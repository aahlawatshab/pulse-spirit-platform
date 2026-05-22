package server

import (
	"context"
	"errors"
	"imagine_backend/config"
	"imagine_backend/internal/db"
	"imagine_backend/internal/middleware"
	"log"
	"net/http"
	"os"
	"os/signal"
	"strings"
	"syscall"
	"time"

	"github.com/gin-gonic/gin"
)

type Server struct {
	httpServer *http.Server
}

func NewServer() *Server {
	r := gin.Default()

	r.Use(
		middleware.IPLoggingMiddleware(),
		middleware.CORSMiddleware(),
		middleware.RateLimiterMiddleware(),
	)

	fs := getFileSystem()
	r.GET("/assets/*filepath", func(c *gin.Context) {
		file := strings.TrimPrefix(c.Param("filepath"), "/")
		f, err := fs.Open("assets/" + file)
		if err != nil {
			c.Status(http.StatusNotFound)
			return
		}
		defer f.Close()
		stat, _ := f.Stat()
		http.ServeContent(c.Writer, c.Request, file, stat.ModTime(), f)
	})

	r.NoRoute(func(c *gin.Context) {
		if strings.HasPrefix(c.Request.URL.Path, "/api/") {
			c.JSON(http.StatusNotFound, gin.H{"error": "API not found"})
			return
		}
		c.JSON(http.StatusNotFound, gin.H{"error": "Not Found"})
	})

	RegisterRoutes(r)

	return &Server{
		httpServer: &http.Server{
			Addr:    ":" + config.AppConfig.Port,
			Handler: r,
		},
	}
}

func (s *Server) Run() {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	if err := runServer(ctx, s.httpServer, 5*time.Second); err != nil {
		log.Fatal(err)
	}
}

func StartServer() {
	config.LoadConfig()
	db.ConnectToDB()
	srv := NewServer()
	srv.Run()
}

func runServer(
	ctx context.Context,
	server *http.Server,
	shutdownTimeOut time.Duration,
) error {
	errCh := make(chan error, 1)
	go func() {
		log.Println("Server running on :" + config.AppConfig.Port)
		if err := server.ListenAndServe(); !errors.Is(err, http.ErrServerClosed) {
			errCh <- err
		}
		close(errCh)
	}()

	stop := make(chan os.Signal, 1)
	signal.Notify(stop, os.Interrupt, syscall.SIGTERM)

	select {
	case err := <-errCh:
		return err
	case <-stop:
		log.Printf("Received shutdown signal")
	case <-ctx.Done():
		log.Printf("Context canceled, shutting down")
	}

	shutDownCtx, cancel := context.WithTimeout(context.Background(), shutdownTimeOut)
	defer cancel()

	if err := server.Shutdown(shutDownCtx); err != nil {
		if closeErr := server.Close(); closeErr != nil {
			return errors.Join(err, closeErr)
		}
		return err
	}

	log.Println("Server stopped gracefully")
	return nil
}

func getFileSystem() http.FileSystem {
	return http.FS(os.DirFS("dist"))
}
