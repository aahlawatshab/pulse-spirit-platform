package repositary

import (
	"imagine_backend/internal/db"
	"imagine_backend/internal/model"
)

type BookingRepository interface {
	Create(booking *model.Booking) error
	FindAll() ([]model.Booking, error)
	FindByID(id uint) (*model.Booking, error)
	Update(booking *model.Booking) error
	Delete(id uint) error
}

type bookingRepository struct{}

func NewBookingRepository() BookingRepository {
	return &bookingRepository{}
}

func (r *bookingRepository) Create(booking *model.Booking) error {
	return db.DB.Create(booking).Error
}

func (r *bookingRepository) FindAll() ([]model.Booking, error) {
	var bookings []model.Booking
	result := db.DB.Order("created_at DESC").Find(&bookings)
	return bookings, result.Error
}

func (r *bookingRepository) FindByID(id uint) (*model.Booking, error) {
	var booking model.Booking
	result := db.DB.First(&booking, id)
	if result.Error != nil {
		return nil, result.Error
	}
	return &booking, nil
}

func (r *bookingRepository) Update(booking *model.Booking) error {
	return db.DB.Save(booking).Error
}

func (r *bookingRepository) Delete(id uint) error {
	return db.DB.Delete(&model.Booking{}, id).Error
}
