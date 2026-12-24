package models

import "time"

type User struct {
	ID           uint   `gorm:"primaryKey"`
	UserID       string `gorm:"size:50;uniqueIndex;not null"`
	FullName     string `gorm:"size:100;not null"`
	Email        string `gorm:"size:100;uniqueIndex;not null"`
	PasswordHash string `gorm:"size:255;not null"`
	CreatedAt    time.Time
	UpdatedAt    time.Time
}
