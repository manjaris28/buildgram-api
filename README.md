# BuildGram API

A simple social media backend built with Go and Gin.

## Features

- Create users
- Get user details
- Create posts
- Get posts
- Like posts
- Add comments
- Request logging middleware

## Tech Stack

- Go
- Gin Framework

## Project Structure

```text
buildgram/
├── handlers/
├── middleware/
├── models/
├── store/
├── utils/
├── main.go
├── go.mod
└── README.md
```

## Installation

Clone the repository:

```bash
git clone <repository-url>
cd buildgram
```

Install dependencies:

```bash
go mod tidy
```

Run the server:

```bash
go run .
```

The API runs on:

```text
http://localhost:8080
```

## API Endpoints

### Users

| Method | Endpoint | Description |
|--------|-----------|-------------|
| POST | `/api/v1/users` | Create a user |
| GET | `/api/v1/users/:id` | Get a user |

### Posts

| Method | Endpoint | Description |
|--------|-----------|-------------|
| POST | `/api/v1/posts` | Create a post |
| GET | `/api/v1/posts` | Get all posts |
| GET | `/api/v1/posts/:id` | Get a post |
| POST | `/api/v1/posts/:id/like` | Like a post |
| POST | `/api/v1/posts/:id/comments` | Add a comment |

## Example Request

Create a user:

```bash
curl -X POST http://localhost:8080/api/v1/users \
-H "Content-Type: application/json" \
-d '{
  "username":"harshit",
  "email":"harshit@example.com",
  "bio":"Hello"
}'
```

## Notes

- Data is currently stored in memory.
- Restarting the server clears all data.
- This project is for learning purposes.