# 🧠 Backend Design & Implementation Notes

This project is built using Node.js and Express following a modular MVC architecture to ensure clean separation of concerns between routes, controllers, middleware, models, and utilities.

The codebase is organized into feature-based folders such as controllers, routes, models, middleware, database configuration, and utility functions to promote scalability, maintainability, and testability in a production-grade environment.

Authentication is implemented using a JWT-based Access Token and Refresh Token strategy. The access token is used to authorize protected API requests, while the refresh token is securely stored in the database to manage user sessions and support future token refresh workflows.

Authorization is enforced using a custom ownership middleware that ensures users can only update or delete notes they have created by comparing the note's userId with the authenticated user's ID extracted from the token. This enforces resource-level access control on the server.

Input validation is handled at the controller layer to enforce constraints on note creation and update operations, such as non-empty titles and character limits on title and body fields.

A simple in-memory per-user rate limiting middleware has been implemented to restrict excessive note creation requests (maximum 10 requests per minute per user), improving API stability and preventing abuse.

Reusable utility classes such as ApiError and ApiResponse are used to standardize error handling and API responses across the application.

A health check endpoint is also implemented to verify API availability and support service monitoring.

---

## 📁 Folder Structure

The project follows a layered architecture for better code organization:

```
src/
│
├── controllers/
├── models/
├── routes/
├── middleware/
├── utils/
├── db/
└── app.js
```

This structure ensures:

- Separation of business logic from request handling
- Reusable middleware for authentication and authorization
- Centralized error and response handling
- Improved maintainability and scalability

---

## 📈 Improvements with More Time

With more time, the following enhancements could be implemented:

- Database-backed rate limiting (Redis)
- Role-based authorization support
- Centralized request validation using schema validators (e.g., Zod/Joi)
- Unit and integration testing
- Logging and monitoring support
- Refresh token rotation for improved security
- API documentation using Swagger/OpenAPI