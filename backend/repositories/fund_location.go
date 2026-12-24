package repositories

import (
	"testcode/config"
	"testcode/models"
)

func CreateFundLocation(location *models.FundLocation) error {
	return config.DB.Create(location).Error
}

func GetFundLocations(userID uint) ([]models.FundLocation, error) {
	var locations []models.FundLocation

	err := config.DB.
		Where("user_id = ? AND is_archived = ?", userID, false).
		Find(&locations).Error

	return locations, err
}

func GetFundLocationByID(id, userID uint) (*models.FundLocation, error) {
	var location models.FundLocation

	err := config.DB.
		Where("id = ? AND user_id = ? AND is_archived = ?", id, userID, false).
		First(&location).Error

	if err != nil {
		return nil, err
	}

	return &location, nil
}

func UpdateFundLocation(id, userID uint, name string, initialBalance int64) error {
	return config.DB.Model(&models.FundLocation{}).
		Where("id = ? AND user_id = ? AND is_archived = ?", id, userID, false).
		Updates(map[string]interface{}{
			"name":            name,
			"initial_balance": initialBalance,
		}).Error
}

func ArchiveFundLocation(id, userID uint) error {
	return config.DB.Model(&models.FundLocation{}).
		Where("id = ? AND user_id = ? AND is_archived = ?", id, userID, false).
		Update("is_archived", true).Error
}
