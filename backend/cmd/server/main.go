package main

import (
	"imagine_backend/config"
	"imagine_backend/internal/db"
	"imagine_backend/internal/server"
)

func main() {
	config.LoadConfig()
	db.ConnectToDB()
	srv := server.NewServer()
	srv.Run()
}
