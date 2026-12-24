package main

import (
	"log"

	"testcode/config"
	"testcode/models"
	"testcode/routes"

	"github.com/joho/godotenv"

	"github.com/gofiber/fiber/v2"
)

func main() {
	config.ConnectDatabase()

	err := config.DB.AutoMigrate(&models.User{}, &models.Category{}, &models.FundLocation{}, &models.Expense{})
	if err != nil {
		log.Fatal("Migration failed:", err)
	}
	if err := godotenv.Load(); err != nil {
		log.Fatal("Failed to load .env")
	}

	app := fiber.New()

	routes.SetupRoutes(app)

	log.Fatal(app.Listen(":8080"))
}
