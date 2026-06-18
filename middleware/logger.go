package middleware

import (
	"fmt"
	"time"

	"github.com/gin-gonic/gin"
)

func RequestLogger() gin.HandlerFunc {
	return func(c *gin.Context) {
		start := time.Now()

		c.Next()

		fmt.Printf(
			"[BuildGram] %s %s | %v\n",
			c.Request.Method,
			c.Request.URL.Path,
			time.Since(start),
		)
	}
}
