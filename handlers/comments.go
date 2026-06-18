package handlers

import (
	"buildgram/models"
	"buildgram/store"
	"buildgram/utils"
	"strconv"
	"time"

	"github.com/gin-gonic/gin"
)

func LikePost(c *gin.Context) {
	id, err := strconv.Atoi(c.Param("id"))

	if err != nil {
		utils.Error(c, 400, "invalid post id")
		return
	}

	for i := range store.Posts {
		if store.Posts[i].ID == id {
			store.Posts[i].LikesCount++

			utils.Success(c, 200, store.Posts[i])
			return
		}
	}

	utils.Error(c, 404, "post not found")
}

func AddComment(c *gin.Context) {
	postID, err := strconv.Atoi(c.Param("id"))

	if err != nil {
		utils.Error(c, 400, "invalid post id")
		return
	}

	var req models.CreateCommentRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		utils.Error(c, 400, err.Error())
		return
	}

	comment := models.Comment{
		ID:        store.CommentID,
		PostID:    postID,
		UserID:    req.UserID,
		Text:      req.Text,
		Timestamp: time.Now(),
	}

	store.CommentID++
	store.Comments = append(store.Comments, comment)

	utils.Success(c, 201, comment)
}
