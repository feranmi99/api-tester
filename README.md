# API Tester Backend

A production-ready, scalable backend service for API testing, similar to Postman.

## Tech Stack
- **Node.js** with **TypeScript**
- **Express** for API routing
- **Mongoose** for MongoDB object modeling
- **Axios** for request execution
- **Zod** for schema validation
- **Swagger** for API documentation
- **Docker** for containerization

## Features
- **Send HTTP Requests**: GET, POST, PUT, DELETE with support for headers, query params, and JSON body.
- **Environment Variables**: Dynamically replace `{{variable}}` placeholders in URLs, headers, and bodies.
- **Request History**: Automatically saves every request and response for later retrieval.
- **Collections**: Group related requests into collections.
- **Authentication**: Supports Bearer Tokens, API Keys, and Basic Auth.
- **Rate Limiting**: Protection against API abuse.
- **Validation**: Strict request body validation.

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (Running locally or via Docker)

### Installation
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables in `.env`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/api-tester
   NODE_ENV=development
   ```

### Running Locally
- **Development Mode**: `npm run dev`
- **Build**: `npm run build`
- **Production Mode**: `npm run start`

### Documentation
Once the server is running, visit:
`http://localhost:5000/api-docs`

### Testing
```bash
npm test
```

### Docker
Run the entire stack with one command:
```bash
docker-compose up --build
```

## API Endpoints

### Requests
- `POST /api/request/send`: Send and save a request.
- `GET /api/request/history`: Get recent request history.
- `POST /api/request/save`: Save a request config without executing.

### Collections
- `POST /api/collection`: Create a new collection.
- `GET /api/collections`: List all collections.
- `PUT /api/collection/add`: Add a request to a collection.
