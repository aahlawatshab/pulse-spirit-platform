package services

import (
	"imagine_backend/internal/apperror"
	"imagine_backend/internal/dto"
	"imagine_backend/internal/model"
	"imagine_backend/internal/repositary"
)

type BookingService interface {
	CreateBooking(req *dto.CreateBookingRequest) (*model.Booking, *apperror.AppError)
	ListBookings() ([]model.Booking, *apperror.AppError)
	UpdateBookingStatus(id uint, req *dto.UpdateBookingStatusRequest) *apperror.AppError
	DeleteBooking(id uint) *apperror.AppError
}

type bookingService struct {
	repo repositary.BookingRepository
}

func NewBookingService(repo repositary.BookingRepository) BookingService {
	return &bookingService{repo: repo}
}

func (s *bookingService) CreateBooking(req *dto.CreateBookingRequest) (*model.Booking, *apperror.AppError) {
	booking := &model.Booking{
		Service:       req.Service,
		Package:       req.Package,
		VehicleType:   req.VehicleType,
		PreferredDate: req.PreferredDate,
		PreferredTime: req.PreferredTime,
		CustomerName:  req.CustomerName,
		Phone:         req.Phone,
		Email:         req.Email,
		Notes:         req.Notes,
		Status:        "pending",
	}
	if err := s.repo.Create(booking); err != nil {
		return nil, apperror.InternalServerError("Failed to create booking", err.Error())
	}
	return booking, nil
}

func (s *bookingService) ListBookings() ([]model.Booking, *apperror.AppError) {
	bookings, err := s.repo.FindAll()
	if err != nil {
		return nil, apperror.InternalServerError("Failed to retrieve bookings", err.Error())
	}
	return bookings, nil
}

func (s *bookingService) UpdateBookingStatus(id uint, req *dto.UpdateBookingStatusRequest) *apperror.AppError {
	booking, err := s.repo.FindByID(id)
	if err != nil {
		return apperror.NotFound("Booking not found", err.Error())
	}
	booking.Status = req.Status
	if err := s.repo.Update(booking); err != nil {
		return apperror.InternalServerError("Failed to update booking status", err.Error())
	}
	return nil
}

func (s *bookingService) DeleteBooking(id uint) *apperror.AppError {
	_, err := s.repo.FindByID(id)
	if err != nil {
		return apperror.NotFound("Booking not found", err.Error())
	}
	if err := s.repo.Delete(id); err != nil {
		return apperror.InternalServerError("Failed to delete booking", err.Error())
	}
	return nil
}
