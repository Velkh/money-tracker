package handler

import (
	"strconv"

	"testcode/services"

	"github.com/gofiber/fiber/v2"
)

func getUserID(c *fiber.Ctx) (uint, error) {
	userID, ok := c.Locals("user_id").(uint)
	if !ok || userID == 0 {
		return 0, fiber.ErrUnauthorized
	}

	return userID, nil
}

func getCategoryID(c *fiber.Ctx) (uint, error) {
	id, err := strconv.ParseUint(c.Params("id"), 10, 64)
	if err != nil || id == 0 {
		return 0, fiber.ErrBadRequest
	}

	return uint(id), nil
}

func CreateCategory(c *fiber.Ctx) error {
	var input struct {
		Name string `json:"name"`
	}

	if err := c.BodyParser(&input); err != nil {
		return c.Status(400).JSON(fiber.Map{
			"message": "Invalid request body",
		})
	}

	userID, err := getUserID(c)
	if err != nil {
		return c.SendStatus(401)
	}

	if err := services.CreateCategory(userID, input.Name); err != nil {
		return c.Status(400).JSON(fiber.Map{
			"message": err.Error(),
		})
	}

	return c.Status(201).JSON(fiber.Map{
		"message": "Category created successfully",
	})
}

func GetCategories(c *fiber.Ctx) error {
	userID, err := getUserID(c)
	if err != nil {
		return c.SendStatus(401)
	}

	categories, err := services.GetCategories(userID)
	if err != nil {
		return c.SendStatus(500)
	}

	return c.JSON(fiber.Map{
		"data": categories,
	})
}

func GetCategoryByID(c *fiber.Ctx) error {
	id, err := getCategoryID(c)
	if err != nil {
		return c.SendStatus(400)
	}

	userID, err := getUserID(c)
	if err != nil {
		return c.SendStatus(401)
	}

	category, err := services.GetCategoryByID(id, userID)
	if err != nil {
		if services.IsNotFound(err) {
			return c.SendStatus(404)
		}
		return c.SendStatus(500)
	}

	return c.JSON(fiber.Map{
		"data": category,
	})
}

func UpdateCategory(c *fiber.Ctx) error {
	id, err := getCategoryID(c)
	if err != nil {
		return c.SendStatus(400)
	}

	userID, err := getUserID(c)
	if err != nil {
		return c.SendStatus(401)
	}

	var input struct {
		Name string `json:"name"`
	}

	if err := c.BodyParser(&input); err != nil {
		return c.SendStatus(400)
	}

	err = services.UpdateCategory(id, userID, input.Name)
	if err != nil {
		if services.IsNotFound(err) {
			return c.SendStatus(404)
		}
		return c.Status(400).JSON(fiber.Map{
			"message": err.Error(),
		})
	}

	return c.JSON(fiber.Map{
		"message": "Category updated successfully",
	})
}

func DeleteCategory(c *fiber.Ctx) error {
	id, err := getCategoryID(c)
	if err != nil {
		return c.SendStatus(400)
	}

	userID, err := getUserID(c)
	if err != nil {
		return c.SendStatus(401)
	}

	err = services.DeleteCategory(id, userID)
	if err != nil {
		if services.IsNotFound(err) {
			return c.SendStatus(404)
		}
		return c.SendStatus(500)
	}

	return c.JSON(fiber.Map{
		"message": "Category archived successfully",
	})
}
