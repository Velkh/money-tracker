package models

import "time"

type FundLocation struct {
	ID             uint      `gorm:"primaryKey" json:"id"`
	UserID         uint      `gorm:"not null;uniqueIndex:idx_user_fund_location" json:"-"`
	Name           string    `gorm:"size:100;not null;uniqueIndex:idx_user_fund_location" json:"name"`
	InitialBalance int64     `gorm:"not null;default:0" json:"initial_balance"`
	IsArchived     bool      `gorm:"default:false" json:"is_archived"`
	CreatedAt      time.Time `json:"created_at"`
	UpdatedAt      time.Time `json:"updated_at"`
}
