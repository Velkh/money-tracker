package repositories

import (
	"time"

	"testcode/config"
	"testcode/models"
)

type CategoryExpenseSummary struct {
	CategoryID   uint   `json:"category_id"`
	CategoryName string `json:"category_name"`
	Total        int64  `json:"total"`
	Count        int64  `json:"transaction_count"`
}

type ExpenseReportSummary struct {
	TotalExpenses     int64                    `json:"total_expenses"`
	TotalTransactions int64                    `json:"total_transactions"`
	Categories        []CategoryExpenseSummary `json:"categories"`
}

func GetExpenseReport(
	userID uint,
	startDate time.Time,
	endDate time.Time,
) (*ExpenseReportSummary, error) {

	report := &ExpenseReportSummary{
		Categories: []CategoryExpenseSummary{},
	}

	endExclusive := endDate.AddDate(0, 0, 1)

	// Total pengeluaran
	err := config.DB.Model(&models.Expense{}).
		Select("COALESCE(SUM(amount), 0)").
		Where(
			"user_id = ? AND transaction_date >= ? AND transaction_date < ?",
			userID,
			startDate,
			endExclusive,
		).
		Scan(&report.TotalExpenses).Error

	if err != nil {
		return nil, err
	}

	// Jumlah transaksi
	err = config.DB.Model(&models.Expense{}).
		Where(
			"user_id = ? AND transaction_date >= ? AND transaction_date < ?",
			userID,
			startDate,
			endExclusive,
		).
		Count(&report.TotalTransactions).Error

	if err != nil {
		return nil, err
	}

	// Rekap berdasarkan kategori
	err = config.DB.Model(&models.Expense{}).
		Select(`
            expenses.category_id,
            categories.name AS category_name,
            SUM(expenses.amount) AS total,
            COUNT(expenses.id) AS count
        `).
		Joins("LEFT JOIN categories ON categories.id = expenses.category_id").
		Where(
			"expenses.user_id = ? AND expenses.transaction_date >= ? AND expenses.transaction_date < ?",
			userID,
			startDate,
			endExclusive,
		).
		Group("expenses.category_id, categories.name").
		Order("total DESC").
		Scan(&report.Categories).Error

	if err != nil {
		return nil, err
	}

	return report, nil
}
