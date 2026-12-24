package handler

import "github.com/gofiber/fiber/v2"

func Profile(c *fiber.Ctx) error {
	return c.JSON(fiber.Map{
		"message": "You are authenticated",
		"user_id": c.Locals("user_id"),
	})
}
