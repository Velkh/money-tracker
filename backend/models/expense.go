package models

import "time"

type Expense struct {
	ID              uint         `gorm:"primaryKey" json:"id"`
	UserID          uint         `gorm:"not null;index" json:"-"`
	CategoryID      uint         `gorm:"not null;index" json:"category_id"`
	Amount          int64        `gorm:"not null" json:"amount"`
	Description     string       `gorm:"size:255" json:"description"`
	FundLocationID  uint         `gorm:"not null;index" json:"fund_location_id"`
	FundLocation    FundLocation `gorm:"foreignKey:FundLocationID" json:"fund_location,omitempty"`
	TransactionDate time.Time    `gorm:"not null;index" json:"transaction_date"`
	Category        Category     `gorm:"foreignKey:CategoryID" json:"category,omitempty"`
	CreatedAt       time.Time    `json:"created_at"`
	UpdatedAt       time.Time    `json:"updated_at"`
}
