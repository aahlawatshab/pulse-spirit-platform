package handler

import (
	"net/http"
	"strconv"

	"imagine_backend/internal/apperror"
	"imagine_backend/internal/dto"
	"imagine_backend/internal/repositary"
	"imagine_backend/internal/services"

	"github.com/gin-gonic/gin"
)

type BookingHandler struct {
	service services.BookingService
}

func NewBookingHandler() *BookingHandler {
	repo := repositary.NewBookingRepository()
	svc := services.NewBookingService(repo)
	return &BookingHandler{service: svc}
}

func (h *BookingHandler) CreateBooking(c *gin.Context) {
	var req dto.CreateBookingRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		apperror.BadRequest("Invalid request body", err.Error()).SendError(c)
		return
	}

	booking, appErr := h.service.CreateBooking(&req)
	if appErr != nil {
		appErr.SendError(c)
		return
	}

	c.JSON(http.StatusCreated, dto.BookingResponse{
		ID:            booking.ID,
		Service:       booking.Service,
		Package:       booking.Package,
		VehicleType:   booking.VehicleType,
		PreferredDate: booking.PreferredDate,
		PreferredTime: booking.PreferredTime,
		CustomerName:  booking.CustomerName,
		Phone:         booking.Phone,
		Email:         booking.Email,
		Notes:         booking.Notes,
		Status:        booking.Status,
		CreatedAt:     booking.CreatedAt.Format("2006-01-02T15:04:05Z07:00"),
		UpdatedAt:     booking.UpdatedAt.Format("2006-01-02T15:04:05Z07:00"),
	})
}

func (h *BookingHandler) ListBookings(c *gin.Context) {
	userID := c.GetString("user_id")
	if userID == "" {
		apperror.Unauthorized("Unauthorized").SendError(c)
		return
	}

	bookings, appErr := h.service.ListBookings()
	if appErr != nil {
		appErr.SendError(c)
		return
	}

	response := make([]dto.BookingResponse, 0, len(bookings))
	for _, b := range bookings {
		response = append(response, dto.BookingResponse{
			ID:            b.ID,
			Service:       b.Service,
			Package:       b.Package,
			VehicleType:   b.VehicleType,
			PreferredDate: b.PreferredDate,
			PreferredTime: b.PreferredTime,
			CustomerName:  b.CustomerName,
			Phone:         b.Phone,
			Email:         b.Email,
			Notes:         b.Notes,
			Status:        b.Status,
			CreatedAt:     b.CreatedAt.Format("2006-01-02T15:04:05Z07:00"),
			UpdatedAt:     b.UpdatedAt.Format("2006-01-02T15:04:05Z07:00"),
		})
	}

	c.JSON(http.StatusOK, response)
}

func (h *BookingHandler) UpdateBookingStatus(c *gin.Context) {
	userID := c.GetString("user_id")
	if userID == "" {
		apperror.Unauthorized("Unauthorized").SendError(c)
		return
	}

	idStr := c.Param("id")
	id, err := strconv.ParseUint(idStr, 10, 32)
	if err != nil {
		apperror.BadRequest("Invalid booking ID").SendError(c)
		return
	}

	var req dto.UpdateBookingStatusRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		apperror.BadRequest("Invalid request body", err.Error()).SendError(c)
		return
	}

	appErr := h.service.UpdateBookingStatus(uint(id), &req)
	if appErr != nil {
		appErr.SendError(c)
		return
	}

	c.JSON(http.StatusOK, dto.BookingSuccessResponse{Success: true})
}

func (h *BookingHandler) DeleteBooking(c *gin.Context) {
	userID := c.GetString("user_id")
	if userID == "" {
		apperror.Unauthorized("Unauthorized").SendError(c)
		return
	}

	idStr := c.Param("id")
	id, err := strconv.ParseUint(idStr, 10, 32)
	if err != nil {
		apperror.BadRequest("Invalid booking ID").SendError(c)
		return
	}

	appErr := h.service.DeleteBooking(uint(id))
	if appErr != nil {
		appErr.SendError(c)
		return
	}

	c.JSON(http.StatusOK, dto.BookingSuccessResponse{Success: true})
}
