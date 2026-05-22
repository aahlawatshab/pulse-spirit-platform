package main

import (
	"imagine_backend/config"
	"imagine_backend/internal/db"
	"imagine_backend/internal/model"
)

func main() {
	config.LoadConfig()
	db.ConnectToDB()
	err := db.DB.AutoMigrate(&model.User{}, &model.Booking{})
	if err != nil {
		panic("migration failed: " + err.Error())
	}
}
