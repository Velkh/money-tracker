package services

import (
	"errors"
	"time"

	"testcode/repositories"
)

func GetExpenseReport(
	userID uint,
	startDateStr string,
	endDateStr string,
) (*repositories.ExpenseReportSummary, error) {

	startDate, err := time.ParseInLocation(
		"2006-01-02",
		startDateStr,
		time.Local,
	)
	if err != nil {
		return nil, errors.New("invalid start_date format, use YYYY-MM-DD")
	}

	endDate, err := time.ParseInLocation(
		"2006-01-02",
		endDateStr,
		time.Local,
	)
	if err != nil {
		return nil, errors.New("invalid end_date format, use YYYY-MM-DD")
	}

	if endDate.Before(startDate) {
		return nil, errors.New("end_date cannot be earlier than start_date")
	}

	return repositories.GetExpenseReport(userID, startDate, endDate)
}
