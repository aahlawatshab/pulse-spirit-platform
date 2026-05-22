package handler

import (
	"github.com/gin-gonic/gin"
	"imagine_backend/internal/middleware"
)

// RegisterRoutes registers all generated API routes.
func RegisterRoutes(rg *gin.RouterGroup) {
	h := NewBookingHandler()

	// Public routes
	rg.GET("/health", HealthCheck)
	rg.POST("/bookings", h.CreateBooking)

	// Protected routes — valid JWT required
	auth := rg.Group("")
	auth.Use(middleware.AuthMiddleware())
	{
		auth.GET("/bookings", h.ListBookings)
		auth.PUT("/bookings/:id", h.UpdateBookingStatus)
		auth.DELETE("/bookings/:id", h.DeleteBooking)
	}
}
