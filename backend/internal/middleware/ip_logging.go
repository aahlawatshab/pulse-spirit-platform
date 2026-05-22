package middleware

import (
	"log"
	"time"

	"github.com/gin-gonic/gin"
)

func IPLoggingMiddleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		start := time.Now()
		clientIP := c.ClientIP()
		method := c.Request.Method
		path := c.Request.URL.Path

		c.Next()

		duration := time.Since(start)
		statusCode := c.Writer.Status()
		log.Printf("[IP: %s] %s %s | %d | %v", clientIP, method, path, statusCode, duration)
	}
}
