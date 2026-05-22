package dto

type CreateBookingRequest struct {
	Service       string `json:"service" binding:"required"`
	Package       string `json:"package"`
	VehicleType   string `json:"vehicle_type" binding:"required"`
	PreferredDate string `json:"preferred_date"`
	PreferredTime string `json:"preferred_time"`
	CustomerName  string `json:"customer_name" binding:"required"`
	Phone         string `json:"phone" binding:"required"`
	Email         string `json:"email"`
	Notes         string `json:"notes"`
}

type UpdateBookingStatusRequest struct {
	Status string `json:"status" binding:"required"`
}

type BookingResponse struct {
	ID            uint   `json:"id"`
	Service       string `json:"service"`
	Package       string `json:"package"`
	VehicleType   string `json:"vehicle_type"`
	PreferredDate string `json:"preferred_date"`
	PreferredTime string `json:"preferred_time"`
	CustomerName  string `json:"customer_name"`
	Phone         string `json:"phone"`
	Email         string `json:"email"`
	Notes         string `json:"notes"`
	Status        string `json:"status"`
	CreatedAt     string `json:"created_at"`
	UpdatedAt     string `json:"updated_at"`
}

type BookingSuccessResponse struct {
	Success bool `json:"success"`
}
