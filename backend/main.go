package main

import (
	"log"

	"testcode/config"
	"testcode/models"
	"testcode/routes"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
	"github.com/joho/godotenv"
)

func main() {
	if err := godotenv.Load(); err != nil {
		log.Fatal("Failed to load .env")
	}

	config.ConnectDatabase()

	err := config.DB.AutoMigrate(
		&models.User{},
		&models.Category{},
		&models.FundLocation{},
		&models.Expense{},
	)
	if err != nil {
		log.Fatal("Migration failed:", err)
	}

	app := fiber.New()

	app.Use(cors.New(cors.Config{
		AllowOrigins: "http://localhost:5173,http://127.0.0.1:5173",
		AllowMethods: "GET,POST,PUT,DELETE,PATCH,OPTIONS",
		AllowHeaders: "Origin,Content-Type,Accept,Authorization",
	}))

	routes.SetupRoutes(app)

	log.Fatal(app.Listen(":8080"))
}
