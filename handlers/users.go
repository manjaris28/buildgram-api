package handlers

import (
	"buildgram/models"
	"buildgram/store"
	"buildgram/utils"
	"strconv"

	"github.com/gin-gonic/gin"
)

func CreateUser(c *gin.Context) {
	var req models.CreateUserRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		utils.Error(c, 400, err.Error())
		return
	}

	user := models.User{
		ID:       store.UserID,
		Username: req.Username,
		Email:    req.Email,
		Bio:      req.Bio,
	}

	store.UserID++
	store.Users = append(store.Users, user)

	utils.Success(c, 201, user)
}

func GetUser(c *gin.Context) {
	id, err := strconv.Atoi(c.Param("id"))

	if err != nil {
		utils.Error(c, 400, "invalid user id")
		return
	}

	for _, user := range store.Users {
		if user.ID == id {
			utils.Success(c, 200, user)
			return
		}
	}

	utils.Error(c, 404, "user not found")
}
