package services

import (
	"errors"
	"strings"

	"testcode/models"
	"testcode/repositories"

	"golang.org/x/crypto/bcrypt"
)

type RegisterInput struct {
	UserID   string `json:"user_id"`
	FullName string `json:"full_name"`
	Email    string `json:"email"`
	Password string `json:"password"`
}

func RegisterUser(input RegisterInput) error {
	if strings.TrimSpace(input.UserID) == "" ||
		strings.TrimSpace(input.FullName) == "" ||
		strings.TrimSpace(input.Email) == "" {
		return errors.New("all fields are required")
	}

	if len(input.Password) < 8 {
		return errors.New("password must be at least 8 characters")
	}

	hashedPassword, err := bcrypt.GenerateFromPassword(
		[]byte(input.Password),
		bcrypt.DefaultCost,
	)
	if err != nil {
		return err
	}

	user := models.User{
		UserID:       input.UserID,
		FullName:     input.FullName,
		Email:        input.Email,
		PasswordHash: string(hashedPassword),
	}

	return repositories.CreateUser(&user)
}

func LoginUser(identifier, password string) (*models.User, error) {
	user, err := repositories.FindUserByIdentifier(identifier)
	if err != nil {
		return nil, errors.New("invalid user ID/email or password")
	}

	err = bcrypt.CompareHashAndPassword(
		[]byte(user.PasswordHash),
		[]byte(password),
	)

	if err != nil {
		return nil, errors.New("invalid user ID/email or password")
	}

	return user, nil
}
