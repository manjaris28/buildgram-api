package main

import (
	"buildgram/handlers"
	"buildgram/middleware"

	"github.com/gin-gonic/gin"
)

func main() {
	router := gin.Default()
	router.Use(middleware.RequestLogger())

	v1 := router.Group("/api/v1")
	{
		v1.POST("/users", handlers.CreateUser)
		v1.GET("/users/:id", handlers.GetUser)
		v1.POST("/posts", handlers.CreatePost)
		v1.GET("/posts", handlers.GetPosts)
		v1.GET("/posts/:id", handlers.GetPost)

		v1.POST("/posts/:id/like", handlers.LikePost)
		v1.POST("/posts/:id/comments", handlers.AddComment)
	}

	router.Run(":8080")
}
