package handlers

import (
	"buildgram/models"
	"buildgram/store"
	"buildgram/utils"
	"strconv"
	"time"

	"github.com/gin-gonic/gin"
)

func CreatePost(c *gin.Context) {
	var req models.CreatePostRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		utils.Error(c, 400, err.Error())
		return
	}

	post := models.Post{
		ID:         store.PostID,
		UserID:     req.UserID,
		ImageURL:   req.ImageURL,
		Caption:    req.Caption,
		Timestamp:  time.Now(),
		LikesCount: 0,
	}

	store.PostID++
	store.Posts = append(store.Posts, post)

	utils.Success(c, 201, post)
}

func GetPosts(c *gin.Context) {
	utils.Success(c, 200, store.Posts)
}

func GetPost(c *gin.Context) {
	id, err := strconv.Atoi(c.Param("id"))

	if err != nil {
		utils.Error(c, 400, "invalid post id")
		return
	}

	for _, post := range store.Posts {
		if post.ID == id {

			var comments []models.Comment

			for _, comment := range store.Comments {
				if comment.PostID == id {
					comments = append(comments, comment)
				}
			}

			utils.Success(c, 200, gin.H{
				"post":     post,
				"comments": comments,
			})

			return
		}
	}

	utils.Error(c, 404, "post not found")
}
