package repositories

import (
	"testcode/config"
	"testcode/models"
)

func CreateCategory(category *models.Category) error {
	return config.DB.Create(category).Error
}

func GetCategories(userID uint) ([]models.Category, error) {
	var categories []models.Category

	err := config.DB.Where(
		"user_id = ? AND is_archived = ?",
		userID,
		false,
	).Find(&categories).Error

	return categories, err
}

func GetCategoryByID(id, userID uint) (*models.Category, error) {
	var category models.Category

	err := config.DB.Where(
		"id = ? AND user_id = ? AND is_archived = ?",
		id, userID, false,
	).First(&category).Error

	if err != nil {
		return nil, err
	}

	return &category, nil
}

func UpdateCategory(id, userID uint, name string) error {
	return config.DB.Model(&models.Category{}).
		Where("id = ? AND user_id = ? AND is_archived = ?", id, userID, false).
		Update("name", name).Error
}

func ArchiveCategory(id, userID uint) error {
	return config.DB.Model(&models.Category{}).
		Where("id = ? AND user_id = ? AND is_archived = ?", id, userID, false).
		Update("is_archived", true).Error
}
