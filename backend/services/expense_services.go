package services

import (
	"errors"
	"strings"
	"time"

	"testcode/models"
	"testcode/repositories"

	"gorm.io/gorm"
)

type ExpenseInput struct {
	CategoryID      uint      `json:"category_id"`
	FundLocationID  uint      `json:"fund_location_id"`
	Amount          int64     `json:"amount"`
	Description     string    `json:"description"`
	TransactionDate time.Time `json:"transaction_date"`
}

func validateExpense(input ExpenseInput) error {
	if input.CategoryID == 0 {
		return errors.New("category is required")
	}

	if input.FundLocationID == 0 {
		return errors.New("fund location is required")
	}

	if input.Amount <= 0 {
		return errors.New("amount must be greater than zero")
	}

	if len(input.Description) > 255 {
		return errors.New("description must not exceed 255 characters")
	}

	if input.TransactionDate.IsZero() {
		return errors.New("transaction date is required")
	}

	return nil
}

func CreateExpense(userID uint, input ExpenseInput) error {
	if err := validateExpense(input); err != nil {
		return err
	}

	_, err := repositories.GetCategoryByID(input.CategoryID, userID)
	if err != nil {
		if IsNotFound(err) {
			return errors.New("category not found")
		}
		return err
	}

	expense := models.Expense{
		UserID:          userID,
		CategoryID:      input.CategoryID,
		FundLocationID:  input.FundLocationID,
		Amount:          input.Amount,
		Description:     strings.TrimSpace(input.Description),
		TransactionDate: input.TransactionDate,
	}

	return repositories.CreateExpenseWithBalance(&expense)
}

func GetExpenses(userID uint) ([]models.Expense, error) {
	return repositories.GetExpenses(userID)
}

func GetExpenseByID(id, userID uint) (*models.Expense, error) {
	return repositories.GetExpenseByID(id, userID)
}

func UpdateExpense(id, userID uint, input ExpenseInput) error {
	if err := validateExpense(input); err != nil {
		return err
	}

	_, err := repositories.GetExpenseByID(id, userID)
	if err != nil {
		return err
	}

	_, err = repositories.GetCategoryByID(input.CategoryID, userID)
	if err != nil {
		if IsNotFound(err) {
			return errors.New("category not found")
		}
		return err
	}

	expense := models.Expense{
		ID:              id,
		UserID:          userID,
		CategoryID:      input.CategoryID,
		FundLocationID:  input.FundLocationID,
		Amount:          input.Amount,
		Description:     strings.TrimSpace(input.Description),
		TransactionDate: input.TransactionDate,
	}

	return repositories.UpdateExpenseWithBalance(&expense)
}

func DeleteExpense(id, userID uint) error {
	return repositories.DeleteExpenseWithBalance(id, userID)
}

func IsExpenseNotFound(err error) bool {
	return errors.Is(err, gorm.ErrRecordNotFound)
}
