package main

import (
	"log"
	"os"
	"strings"

	"testcode/config"
	"testcode/models"
	"testcode/routes"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
	"github.com/joho/godotenv"
)

func main() {
	if err := godotenv.Load(); err != nil && !os.IsNotExist(err) {
		log.Printf("Failed to load .env: %v", err)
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

	allowedOrigins := os.Getenv("ALLOWED_ORIGINS")
	if allowedOrigins == "" {
		allowedOrigins = "http://localhost:5173,http://127.0.0.1:5173"
	} else {
		origins := strings.Split(allowedOrigins, ",")
		for index := range origins {
			origins[index] = strings.TrimSpace(origins[index])
		}
		allowedOrigins = strings.Join(origins, ",")
	}

	app.Use(cors.New(cors.Config{
		AllowOrigins: allowedOrigins,
		AllowMethods: "GET,POST,PUT,DELETE,PATCH,OPTIONS",
		AllowHeaders: "Origin,Content-Type,Accept,Authorization",
	}))

	app.Get("/health", func(c *fiber.Ctx) error {
		return c.Status(fiber.StatusOK).JSON(fiber.Map{"status": "healthy"})
	})

	routes.SetupRoutes(app)

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	log.Fatal(app.Listen("0.0.0.0:" + port))
}
