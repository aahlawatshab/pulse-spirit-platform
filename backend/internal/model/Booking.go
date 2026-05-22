package model

import "time"

type Booking struct {
	ID            uint       `gorm:"primaryKey;autoIncrement;index" json:"id"`
	Service       string     `gorm:"type:varchar(255);not null" json:"service"`
	Package       string     `gorm:"type:varchar(255)" json:"package"`
	VehicleType   string     `gorm:"type:varchar(255);not null" json:"vehicle_type"`
	PreferredDate string     `gorm:"type:varchar(100)" json:"preferred_date"`
	PreferredTime string     `gorm:"type:varchar(100)" json:"preferred_time"`
	CustomerName  string     `gorm:"type:varchar(255);not null" json:"customer_name"`
	Phone         string     `gorm:"type:varchar(50);not null" json:"phone"`
	Email         string     `gorm:"type:varchar(255)" json:"email"`
	Notes         string     `gorm:"type:text" json:"notes"`
	Status        string     `gorm:"type:varchar(50);not null;default:'pending';index:status_idx" json:"status"`
	CreatedAt     time.Time  `gorm:"index:created_at_idx" json:"created_at"`
	UpdatedAt     time.Time  `json:"updated_at"`
	DeletedAt     *time.Time `gorm:"index" json:"-"`
}

func (b *Booking) TableName() string {
	return "bookings"
}
