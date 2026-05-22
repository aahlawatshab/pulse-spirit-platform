package apperror

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

type AppError struct {
	Code    int    `json:"-"`
	Message string `json:"message"`
	Err     string `json:"error,omitempty"`
}

func (e *AppError) Error() string {
	return e.Message
}

func (e *AppError) SendError(c *gin.Context) {
	c.JSON(e.Code, e)
}

func New(code int, message string, err ...string) *AppError {
	e := &AppError{
		Code:    code,
		Message: message,
	}
	if len(err) > 0 {
		e.Err = err[0]
	}
	return e
}

func BadRequest(message string, err ...string) *AppError {
	return New(http.StatusBadRequest, message, err...)
}

func Unauthorized(message string, err ...string) *AppError {
	return New(http.StatusUnauthorized, message, err...)
}

func Forbidden(message string, err ...string) *AppError {
	return New(http.StatusForbidden, message, err...)
}

func NotFound(message string, err ...string) *AppError {
	return New(http.StatusNotFound, message, err...)
}

func InternalServerError(message string, err ...string) *AppError {
	return New(http.StatusInternalServerError, message, err...)
}
