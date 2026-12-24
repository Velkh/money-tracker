package services

import (
	"errors"
	"strings"

	"testcode/models"
	"testcode/repositories"

	"gorm.io/gorm"
)

func CreateCategory(userID uint, name string) error {
	name = strings.TrimSpace(name)

	if name == "" {
		return errors.New("category name is required")
	}

	if len(name) > 100 {
		return errors.New("category name must not exceed 100 characters")
	}

	category := models.Category{
		UserID: userID,
		Name:   name,
	}

	return repositories.CreateCategory(&category)
}

func GetCategories(userID uint) ([]models.Category, error) {
	return repositories.GetCategories(userID)
}

func GetCategoryByID(id, userID uint) (*models.Category, error) {
	return repositories.GetCategoryByID(id, userID)
}

func UpdateCategory(id, userID uint, name string) error {
	name = strings.TrimSpace(name)

	if name == "" {
		return errors.New("category name is required")
	}

	if len(name) > 100 {
		return errors.New("category name must not exceed 100 characters")
	}

	category, err := repositories.GetCategoryByID(id, userID)
	if err != nil {
		return err
	}

	category.Name = name

	return repositories.UpdateCategory(id, userID, name)
}

func DeleteCategory(id, userID uint) error {
	_, err := repositories.GetCategoryByID(id, userID)
	if err != nil {
		return err
	}

	return repositories.ArchiveCategory(id, userID)
}

func IsNotFound(err error) bool {
	return errors.Is(err, gorm.ErrRecordNotFound)
}
