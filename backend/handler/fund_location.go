package handler

import (
	"strconv"

	"testcode/services"

	"github.com/gofiber/fiber/v2"
)

func getFundLocationUserID(c *fiber.Ctx) (uint, error) {
	userID, ok := c.Locals("user_id").(uint)
	if !ok || userID == 0 {
		return 0, fiber.ErrUnauthorized
	}

	return userID, nil
}

func getFundLocationID(c *fiber.Ctx) (uint, error) {
	id, err := strconv.ParseUint(c.Params("id"), 10, 64)
	if err != nil || id == 0 {
		return 0, fiber.ErrBadRequest
	}

	return uint(id), nil
}

func CreateFundLocation(c *fiber.Ctx) error {
	userID, err := getFundLocationUserID(c)
	if err != nil {
		return c.Status(401).JSON(fiber.Map{"message": "Unauthorized"})
	}

	var input struct {
		Name           string `json:"name"`
		InitialBalance int64  `json:"initial_balance"`
	}

	if err := c.BodyParser(&input); err != nil {
		return c.Status(400).JSON(fiber.Map{"message": "Invalid request body"})
	}

	err = services.CreateFundLocation(userID, input.Name, input.InitialBalance)
	if err != nil {
		return c.Status(400).JSON(fiber.Map{"message": err.Error()})
	}

	return c.Status(201).JSON(fiber.Map{
		"message": "Fund location created successfully",
	})
}

func GetFundLocations(c *fiber.Ctx) error {
	userID, err := getFundLocationUserID(c)
	if err != nil {
		return c.Status(401).JSON(fiber.Map{"message": "Unauthorized"})
	}

	locations, err := services.GetFundLocations(userID)
	if err != nil {
		return c.Status(500).JSON(fiber.Map{"message": "Failed to retrieve fund locations"})
	}

	return c.JSON(locations)
}

func GetFundLocationByID(c *fiber.Ctx) error {
	userID, err := getFundLocationUserID(c)
	if err != nil {
		return c.Status(401).JSON(fiber.Map{"message": "Unauthorized"})
	}

	id, err := getFundLocationID(c)
	if err != nil {
		return c.Status(400).JSON(fiber.Map{"message": "Invalid fund location ID"})
	}

	location, err := services.GetFundLocationByID(id, userID)
	if err != nil {
		if services.IsFundLocationNotFound(err) {
			return c.Status(404).JSON(fiber.Map{"message": "Fund location not found"})
		}
		return c.Status(500).JSON(fiber.Map{"message": "Failed to retrieve fund location"})
	}

	return c.JSON(location)
}

func UpdateFundLocation(c *fiber.Ctx) error {
	userID, err := getFundLocationUserID(c)
	if err != nil {
		return c.Status(401).JSON(fiber.Map{"message": "Unauthorized"})
	}

	id, err := getFundLocationID(c)
	if err != nil {
		return c.Status(400).JSON(fiber.Map{"message": "Invalid fund location ID"})
	}

	var input struct {
		Name           string `json:"name"`
		InitialBalance int64  `json:"initial_balance"`
	}

	if err := c.BodyParser(&input); err != nil {
		return c.Status(400).JSON(fiber.Map{"message": "Invalid request body"})
	}

	err = services.UpdateFundLocation(id, userID, input.Name, input.InitialBalance)
	if err != nil {
		if services.IsFundLocationNotFound(err) {
			return c.Status(404).JSON(fiber.Map{"message": "Fund location not found"})
		}
		return c.Status(400).JSON(fiber.Map{"message": err.Error()})
	}

	return c.JSON(fiber.Map{"message": "Fund location updated successfully"})
}

func DeleteFundLocation(c *fiber.Ctx) error {
	userID, err := getFundLocationUserID(c)
	if err != nil {
		return c.Status(401).JSON(fiber.Map{"message": "Unauthorized"})
	}

	id, err := getFundLocationID(c)
	if err != nil {
		return c.Status(400).JSON(fiber.Map{"message": "Invalid fund location ID"})
	}

	err = services.DeleteFundLocation(id, userID)
	if err != nil {
		if services.IsFundLocationNotFound(err) {
			return c.Status(404).JSON(fiber.Map{"message": "Fund location not found"})
		}
		return c.Status(500).JSON(fiber.Map{"message": "Failed to archive fund location"})
	}

	return c.JSON(fiber.Map{"message": "Fund location archived successfully"})
}
