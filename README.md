# News Aggregator API

A RESTful API for aggregating news articles with user authentication, personalized preferences, and external news API integration.

## Project Overview

This News Aggregator API provides a complete backend solution for fetching personalized news articles. It includes:

- **User Authentication**: Secure registration and login with JWT tokens
- **User Preferences**: Customizable news preferences (categories, languages, sources)
- **News Fetching**: Integration with NewsAPI to retrieve personalized news articles
- **Input Validation**: Comprehensive validation for all endpoints
- **Error Handling**: Robust error handling throughout the application

## Features

- ✅ User registration with password hashing (bcrypt)
- ✅ User login with JWT token generation
- ✅ Protected routes with JWT authentication middleware
- ✅ User preference management (GET/PUT endpoints)
- ✅ Personalized news fetching based on user preferences
- ✅ Input validation for all endpoints
- ✅ Comprehensive error handling

## Installation Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- A NewsAPI key (get one for free at [newsapi.org](https://newsapi.org))

### Setup Steps

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Configure Environment Variables**

   Create a `.env` file in the root directory:

   ```env
   PORT=3000
   JWT_SECRET=your-secret-key-here-change-this-in-production
   NEWS_API_KEY=your-newsapi-key-here
   ```

   **Important**: Replace `your-secret-key-here` with a strong, random secret key for JWT token signing. Replace `your-newsapi-key-here` with your actual NewsAPI key.

3. **Start the Server**

   ```bash
   # Development mode (with auto-reload)
   npm run dev

   # Production mode
   npm start
   ```

   The server will start on `http://localhost:3000` (or the port specified in your `.env` file).

## API Endpoint Documentation

### Base URL
```
http://localhost:3000/api
```

### Authentication Endpoints

#### POST `/auth/register`
Register a new user.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123"
}
```

**Password Requirements:**
- Minimum 6 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number

**Response (201 Created):**
```json
{
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "preferences": {
      "categories": [],
      "languages": [],
      "sources": []
    },
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Responses:**
- `400 Bad Request`: Invalid input or user already exists
- `500 Internal Server Error`: Server error

---

#### POST `/auth/login`
Login and receive a JWT token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123"
}
```

**Response (200 OK):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "preferences": {
      "categories": [],
      "languages": [],
      "sources": []
    }
  }
}
```

**Error Responses:**
- `400 Bad Request`: Invalid input
- `401 Unauthorized`: Invalid email or password
- `500 Internal Server Error`: Server error

---

### User Preferences Endpoints

All preferences endpoints require authentication. Include the JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

#### GET `/preferences`
Get the logged-in user's preferences.

**Response (200 OK):**
```json
{
  "message": "Preferences retrieved successfully",
  "preferences": {
    "categories": ["technology", "business"],
    "languages": ["en", "es"],
    "sources": ["bbc-news", "techcrunch"]
  }
}
```

**Error Responses:**
- `401 Unauthorized`: Missing or invalid token
- `404 Not Found`: User not found
- `500 Internal Server Error`: Server error

---

#### PUT `/preferences`
Update the logged-in user's news preferences.

**Request Body:**
```json
{
  "categories": ["technology", "science"],
  "languages": ["en"],
  "sources": ["techcrunch", "ars-technica"]
}
```

**Note**: All fields are optional. You can update any combination of fields.

**Valid Categories:**
- `business`, `entertainment`, `general`, `health`, `science`, `sports`, `technology`

**Valid Languages:**
- ISO 639-1 language codes (e.g., `en`, `es`, `fr`, `de`)

**Valid Sources:**
- NewsAPI source IDs (e.g., `bbc-news`, `techcrunch`, `ars-technica`)

**Response (200 OK):**
```json
{
  "message": "Preferences updated successfully",
  "preferences": {
    "categories": ["technology", "science"],
    "languages": ["en"],
    "sources": ["techcrunch", "ars-technica"]
  }
}
```

**Error Responses:**
- `400 Bad Request`: Invalid input or no fields provided
- `401 Unauthorized`: Missing or invalid token
- `404 Not Found`: User not found
- `500 Internal Server Error`: Server error

---

### News Endpoints

All news endpoints require authentication. Include the JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

#### GET `/news`
Fetch news articles based on the logged-in user's preferences.

**Query Parameters (Optional):**
- `q`: Search query for specific keywords

**Example:**
```
GET /api/news
GET /api/news?q=artificial%20intelligence
```

**Response (200 OK):**
```json
{
  "message": "News articles retrieved successfully",
  "articles": [
    {
      "source": {
        "id": "techcrunch",
        "name": "TechCrunch"
      },
      "author": "John Doe",
      "title": "Example News Article",
      "description": "Article description...",
      "url": "https://example.com/article",
      "urlToImage": "https://example.com/image.jpg",
      "publishedAt": "2024-01-01T00:00:00Z",
      "content": "Article content..."
    }
  ],
  "totalResults": 100
}
```

**Error Responses:**
- `401 Unauthorized`: Missing or invalid token, or invalid News API key
- `404 Not Found`: User not found
- `429 Too Many Requests`: Rate limit exceeded
- `503 Service Unavailable`: News API unavailable
- `500 Internal Server Error`: Server or News API error

---

## Project Structure

```
news_aggregator/
├── server.js                 # Main server file
├── package.json              # Dependencies and scripts
├── .env                      # Environment variables (create this)
├── .gitignore               # Git ignore file
├── README.md                # This file
├── middleware/
│   └── auth.js              # JWT authentication middleware
├── models/
│   └── user.js              # User data model
├── routes/
│   ├── auth.js              # Authentication routes
│   ├── preferences.js       # User preferences routes
│   └── news.js              # News fetching routes
└── utils/
    └── validation.js        # Input validation utilities
```

## Technologies Used

- **Express.js**: Web application framework
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT token generation and verification
- **axios**: HTTP client for external API requests
- **express-validator**: Input validation middleware
- **dotenv**: Environment variable management

## Error Handling

The API implements comprehensive error handling for:

- Invalid input validation
- Authentication failures
- Missing or invalid JWT tokens
- User not found scenarios
- News API errors (invalid keys, rate limits, service unavailable)
- Internal server errors

All error responses follow a consistent format:
```json
{
  "error": "Error Type",
  "message": "Human-readable error message",
  "details": []  // Optional: Additional error details
}
```

## Security Features

- Password hashing with bcrypt (salt rounds: 10)
- JWT token-based authentication
- Secure password requirements (uppercase, lowercase, numbers)
- Input validation and sanitization
- Protected routes with authentication middleware

## Testing the API

You can test the API using tools like:
- **Postman**: Import the endpoints and test with sample data
- **cURL**: Command-line HTTP client
- **Thunder Client**: VS Code extension for API testing

### Example cURL Commands

**Register a user:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test123"}'
```

**Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test123"}'
```

**Get preferences (replace TOKEN with your JWT token):**
```bash
curl -X GET http://localhost:3000/api/preferences \
  -H "Authorization: Bearer TOKEN"
```

**Update preferences:**
```bash
curl -X PUT http://localhost:3000/api/preferences \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"categories":["technology"],"languages":["en"]}'
```

**Get news:**
```bash
curl -X GET http://localhost:3000/api/news \
  -H "Authorization: Bearer TOKEN"
```

## Notes

- This project uses an in-memory data store for demonstration purposes. In production, replace it with a proper database (MongoDB, PostgreSQL, etc.).
- JWT tokens expire after 24 hours. Users need to log in again after expiration.
- The NewsAPI free tier has rate limits. Monitor your usage to avoid exceeding limits.
- Always use HTTPS in production and never commit `.env` files to version control.

## License

ISC

## Support

For issues and questions, please refer to the project documentation or contact the development team.
