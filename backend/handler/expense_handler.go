package handler

import (
	"strconv"

	"testcode/services"

	"github.com/gofiber/fiber/v2"
)

func getExpenseUserID(c *fiber.Ctx) (uint, error) {
	userID, ok := c.Locals("user_id").(uint)
	if !ok || userID == 0 {
		return 0, fiber.ErrUnauthorized
	}

	return userID, nil
}

func getExpenseID(c *fiber.Ctx) (uint, error) {
	id, err := strconv.ParseUint(c.Params("id"), 10, 64)
	if err != nil || id == 0 {
		return 0, fiber.ErrBadRequest
	}

	return uint(id), nil
}

func CreateExpense(c *fiber.Ctx) error {
	userID, err := getExpenseUserID(c)
	if err != nil {
		return c.Status(401).JSON(fiber.Map{"message": "Unauthorized"})
	}

	var input services.ExpenseInput
	if err := c.BodyParser(&input); err != nil {
		return c.Status(400).JSON(fiber.Map{"message": "Invalid request body"})
	}

	if err := services.CreateExpense(userID, input); err != nil {
		return c.Status(400).JSON(fiber.Map{"message": err.Error()})
	}

	return c.Status(201).JSON(fiber.Map{
		"message": "Expense created successfully",
	})
}

func GetExpenses(c *fiber.Ctx) error {
	userID, err := getExpenseUserID(c)
	if err != nil {
		return c.Status(401).JSON(fiber.Map{"message": "Unauthorized"})
	}

	expenses, err := services.GetExpenses(userID)
	if err != nil {
		return c.Status(500).JSON(fiber.Map{"message": "Failed to retrieve expenses"})
	}

	return c.JSON(expenses)
}

func GetExpenseByID(c *fiber.Ctx) error {
	userID, err := getExpenseUserID(c)
	if err != nil {
		return c.Status(401).JSON(fiber.Map{"message": "Unauthorized"})
	}

	id, err := getExpenseID(c)
	if err != nil {
		return c.Status(400).JSON(fiber.Map{"message": "Invalid expense ID"})
	}

	expense, err := services.GetExpenseByID(id, userID)
	if err != nil {
		if services.IsExpenseNotFound(err) {
			return c.Status(404).JSON(fiber.Map{"message": "Expense not found"})
		}
		return c.Status(500).JSON(fiber.Map{"message": "Failed to retrieve expense"})
	}

	return c.JSON(expense)
}

func UpdateExpense(c *fiber.Ctx) error {
	userID, err := getExpenseUserID(c)
	if err != nil {
		return c.Status(401).JSON(fiber.Map{"message": "Unauthorized"})
	}

	id, err := getExpenseID(c)
	if err != nil {
		return c.Status(400).JSON(fiber.Map{"message": "Invalid expense ID"})
	}

	var input services.ExpenseInput
	if err := c.BodyParser(&input); err != nil {
		return c.Status(400).JSON(fiber.Map{"message": "Invalid request body"})
	}

	if err := services.UpdateExpense(id, userID, input); err != nil {
		if services.IsExpenseNotFound(err) {
			return c.Status(404).JSON(fiber.Map{"message": "Expense or category not found"})
		}
		return c.Status(400).JSON(fiber.Map{"message": err.Error()})
	}

	return c.JSON(fiber.Map{"message": "Expense updated successfully"})
}

func DeleteExpense(c *fiber.Ctx) error {
	userID, err := getExpenseUserID(c)
	if err != nil {
		return c.Status(401).JSON(fiber.Map{"message": "Unauthorized"})
	}

	id, err := getExpenseID(c)
	if err != nil {
		return c.Status(400).JSON(fiber.Map{"message": "Invalid expense ID"})
	}

	if err := services.DeleteExpense(id, userID); err != nil {
		if services.IsExpenseNotFound(err) {
			return c.Status(404).JSON(fiber.Map{"message": "Expense not found"})
		}
		return c.Status(500).JSON(fiber.Map{"message": "Failed to delete expense"})
	}

	return c.JSON(fiber.Map{"message": "Expense deleted successfully"})
}
