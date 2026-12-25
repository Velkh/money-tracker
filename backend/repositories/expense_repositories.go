package repositories

import (
	"errors"

	"testcode/config"
	"testcode/models"

	"gorm.io/gorm"
	"gorm.io/gorm/clause"
)

// CREATE EXPENSE + KURANGI SALDO
func CreateExpenseWithBalance(expense *models.Expense) error {
	return config.DB.Transaction(func(tx *gorm.DB) error {
		var fund models.FundLocation

		err := tx.Clauses(clause.Locking{Strength: "UPDATE"}).
			Where(
				"id = ? AND user_id = ? AND is_archived = false",
				expense.FundLocationID,
				expense.UserID,
			).
			First(&fund).Error

		if err != nil {
			return errors.New("fund location not found")
		}

		// Kurangi saldo hanya jika mencukupi.
		result := tx.Model(&models.FundLocation{}).
			Where("id = ? AND user_id = ? AND initial_balance >= ?",
				fund.ID, expense.UserID, expense.Amount).
			Update("initial_balance",
				gorm.Expr("initial_balance - ?", expense.Amount))

		if result.Error != nil {
			return result.Error
		}

		if result.RowsAffected == 0 {
			return errors.New("insufficient balance")
		}

		return tx.Create(expense).Error
	})
}

// READ EXPENSES
func GetExpenses(userID uint) ([]models.Expense, error) {
	var expenses []models.Expense

	err := config.DB.
		Preload("Category").
		Preload("FundLocation").
		Where("user_id = ?", userID).
		Order("transaction_date DESC").
		Find(&expenses).Error

	return expenses, err
}

// READ EXPENSE BY ID
func GetExpenseByID(id, userID uint) (*models.Expense, error) {
	var expense models.Expense

	err := config.DB.
		Preload("Category").
		Preload("FundLocation").
		Where("id = ? AND user_id = ?", id, userID).
		First(&expense).Error

	if err != nil {
		return nil, err
	}

	return &expense, nil
}

// UPDATE EXPENSE + KOREKSI SALDO
func UpdateExpenseWithBalance(expense *models.Expense) error {
	return config.DB.Transaction(func(tx *gorm.DB) error {
		var old models.Expense

		err := tx.Clauses(clause.Locking{Strength: "UPDATE"}).
			Where("id = ? AND user_id = ?", expense.ID, expense.UserID).
			First(&old).Error

		if err != nil {
			return err
		}

		var newFund models.FundLocation

		err = tx.Clauses(clause.Locking{Strength: "UPDATE"}).
			Where(
				"id = ? AND user_id = ? AND is_archived = false",
				expense.FundLocationID,
				expense.UserID,
			).
			First(&newFund).Error

		if err != nil {
			return errors.New("fund location not found")
		}

		// Kembalikan saldo transaksi lama.
		if err := tx.Model(&models.FundLocation{}).
			Where("id = ? AND user_id = ?", old.FundLocationID, old.UserID).
			Update("initial_balance",
				gorm.Expr("initial_balance + ?", old.Amount)).Error; err != nil {
			return err
		}

		// Kurangi saldo transaksi baru.
		result := tx.Model(&models.FundLocation{}).
			Where("id = ? AND user_id = ? AND initial_balance >= ?",
				newFund.ID, expense.UserID, expense.Amount).
			Update("initial_balance",
				gorm.Expr("initial_balance - ?", expense.Amount))

		if result.Error != nil {
			return result.Error
		}

		if result.RowsAffected == 0 {
			return errors.New("insufficient balance")
		}

		return tx.Model(&models.Expense{}).
			Where("id = ? AND user_id = ?", expense.ID, expense.UserID).
			Updates(map[string]interface{}{
				"category_id":      expense.CategoryID,
				"fund_location_id": expense.FundLocationID,
				"amount":           expense.Amount,
				"description":      expense.Description,
				"transaction_date": expense.TransactionDate,
			}).Error
	})
}

// DELETE EXPENSE + KEMBALIKAN SALDO
func DeleteExpenseWithBalance(id, userID uint) error {
	return config.DB.Transaction(func(tx *gorm.DB) error {
		var expense models.Expense

		err := tx.Clauses(clause.Locking{Strength: "UPDATE"}).
			Where("id = ? AND user_id = ?", id, userID).
			First(&expense).Error

		if err != nil {
			return err
		}

		result := tx.Model(&models.FundLocation{}).
			Where("id = ? AND user_id = ?",
				expense.FundLocationID, userID).
			Update("initial_balance",
				gorm.Expr("initial_balance + ?", expense.Amount))

		if result.Error != nil {
			return result.Error
		}

		if result.RowsAffected == 0 {
			return errors.New("fund location not found")
		}

		return tx.Delete(&expense).Error
	})
}
