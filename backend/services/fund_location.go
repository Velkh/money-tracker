package services

import (
	"errors"
	"strings"

	"testcode/models"
	"testcode/repositories"

	"gorm.io/gorm"
)

func CreateFundLocation(userID uint, name string, initialBalance int64) error {
	name = strings.TrimSpace(name)

	if name == "" {
		return errors.New("fund location name is required")
	}

	if len(name) > 100 {
		return errors.New("fund location name must not exceed 100 characters")
	}

	if initialBalance < 0 {
		return errors.New("initial balance cannot be negative")
	}

	location := models.FundLocation{
		UserID:         userID,
		Name:           name,
		InitialBalance: initialBalance,
	}

	return repositories.CreateFundLocation(&location)
}

func GetFundLocations(userID uint) ([]models.FundLocation, error) {
	return repositories.GetFundLocations(userID)
}

func GetFundLocationByID(id, userID uint) (*models.FundLocation, error) {
	return repositories.GetFundLocationByID(id, userID)
}

func UpdateFundLocation(id, userID uint, name string, initialBalance int64) error {
	name = strings.TrimSpace(name)

	if name == "" {
		return errors.New("fund location name is required")
	}

	if len(name) > 100 {
		return errors.New("fund location name must not exceed 100 characters")
	}

	if initialBalance < 0 {
		return errors.New("initial balance cannot be negative")
	}

	_, err := repositories.GetFundLocationByID(id, userID)
	if err != nil {
		return err
	}

	return repositories.UpdateFundLocation(id, userID, name, initialBalance)
}

func DeleteFundLocation(id, userID uint) error {
	_, err := repositories.GetFundLocationByID(id, userID)
	if err != nil {
		return err
	}

	return repositories.ArchiveFundLocation(id, userID)
}

func IsFundLocationNotFound(err error) bool {
	return errors.Is(err, gorm.ErrRecordNotFound)
}
