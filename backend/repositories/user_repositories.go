package repositories

import (
	"testcode/config"
	"testcode/models"
)

func CreateUser(user *models.User) error {
	result := config.DB.Create(user)

	return result.Error
}
func FindUserByIdentifier(identifier string) (*models.User, error) {
	var user models.User

	result := config.DB.Where(
		"user_id = ? OR email = ?",
		identifier,
		identifier,
	).First(&user)

	if result.Error != nil {
		return nil, result.Error
	}

	return &user, nil
}
