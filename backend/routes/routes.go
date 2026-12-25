package routes

import (
	"testcode/handler"
	"testcode/middleware"

	"github.com/gofiber/fiber/v2"
)

func SetupRoutes(app *fiber.App) {
	api := app.Group("/api/v1")

	auth := api.Group("/auth")
	auth.Post("/register", handler.Register)
	auth.Post("/login", handler.Login)

	profile := api.Group("/protected", middleware.Protected())
	profile.Get("/profile", handler.Profile)

	categories := api.Group("/categories", middleware.Protected())
	categories.Post("/", handler.CreateCategory)
	categories.Get("/", handler.GetCategories)
	categories.Get("/:id", handler.GetCategoryByID)
	categories.Put("/:id", handler.UpdateCategory)
	categories.Delete("/:id", handler.DeleteCategory)

	fundLocations := api.Group("/fund-locations", middleware.Protected())

	fundLocations.Post("/", handler.CreateFundLocation)
	fundLocations.Get("/", handler.GetFundLocations)
	fundLocations.Get("/:id", handler.GetFundLocationByID)
	fundLocations.Put("/:id", handler.UpdateFundLocation)
	fundLocations.Delete("/:id", handler.DeleteFundLocation)

	expenses := api.Group("/expenses", middleware.Protected())
	expenses.Post("/", handler.CreateExpense)
	expenses.Get("/", handler.GetExpenses)
	expenses.Get("/:id", handler.GetExpenseByID)
	expenses.Put("/:id", handler.UpdateExpense)
	expenses.Delete("/:id", handler.DeleteExpense)

	reports := api.Group("/reports", middleware.Protected())
	reports.Get("/expenses", handler.GetExpenseReport)
}
