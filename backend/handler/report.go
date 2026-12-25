package handler

import (
	"testcode/services"

	"github.com/gofiber/fiber/v2"
)

func GetExpenseReport(c *fiber.Ctx) error {
	userID, ok := c.Locals("user_id").(uint)
	if !ok || userID == 0 {
		return c.Status(401).JSON(fiber.Map{
			"message": "Unauthorized",
		})
	}

	startDate := c.Query("start_date")
	endDate := c.Query("end_date")

	if startDate == "" || endDate == "" {
		return c.Status(400).JSON(fiber.Map{
			"message": "start_date and end_date are required",
		})
	}

	report, err := services.GetExpenseReport(
		userID,
		startDate,
		endDate,
	)

	if err != nil {
		return c.Status(400).JSON(fiber.Map{
			"message": err.Error(),
		})
	}

	return c.JSON(fiber.Map{
		"message": "Expense report retrieved successfully",
		"data":    report,
	})
}
