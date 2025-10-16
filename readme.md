# Dynamic Profile API

A RESTful API endpoint that returns profile information along with dynamic cat facts, built with TypeScript for type safety and better developer experience.

## Live Demo

API Base URL:
👉 http://18.118.187.222:3000

Available Endpoints:

- /me → Profile information with live cat fact

- /api-docs → Swagger documentation

## Features

- ✅ Dynamic profile endpoint at `/me`
- ✅ Real-time UTC timestamp generation
- ✅ Cat Facts API integration
- ✅ Full TypeScript implementation with strict type checking
- ✅ **Swagger documentation at `/api-docs`**
- ✅ Interactive API testing interface
- ✅ Proper error handling and fallbacks
- ✅ CORS enabled
- ✅ Request logging

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- TypeScript knowledge (optional)

## Project Structure

```
.
├── src/
│   ├── server.ts          # Main TypeScript application file
│   └── swagger.ts         # Swagger/OpenAPI configuration
├── dist/                  # Compiled JavaScript (generated)
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── .env.example           # Environment variables template
└── README.md             # This file
```

## Installation

1. **Clone or download the project files**

2. **Install dependencies:**

```bash
npm install
```

## Running the Server

### Development mode (with auto-restart and TypeScript):

```bash
npm run dev
```

This uses `ts-node-dev` for hot reloading during development.

### Build for production:

```bash
npm run build
```

This compiles TypeScript to JavaScript in the `dist/` folder.

### Production mode:

```bash
npm run build
npm start
```

The server will start on `http://localhost:3000`.

## 📚 API Documentation

### Swagger UI

Once the server is running, access the interactive API documentation at:

```
http://localhost:3000/api-docs
```

The Swagger UI provides:

- **Interactive testing** - Try out API endpoints directly from the browser
- **Schema visualization** - See all request/response structures
- **Example responses** - View sample data for each endpoint
- **OpenAPI 3.0 spec** - Standard API documentation format

### Documentation Features

- Detailed endpoint descriptions
- Request/response schemas with examples
- Error response documentation
- TypeScript type definitions reflected in OpenAPI schemas
- Try-it-out functionality for testing

## API Endpoints

### GET /me

Returns profile information with a dynamic cat fact.

**Response Example:**

```json
{
  "status": "success",
  "user": {
    "email": "emmanuelogunke@gmail.com",
    "name": "Emmanuel Oguneko",
    "stack": "Node.js/Express/TypeScript"
  },
  "timestamp": "2025-10-15T12:34:56.789Z",
  "fact": "Cats have over 20 vocalizations, including the purr, meow, and hiss."
}
```

**Status Codes:**

- `200 OK` - Success
- `500 Internal Server Error` - Server or API error

## Testing the API

### Using Swagger UI:

1. Navigate to `http://localhost:3000/api-docs`
2. Click on any endpoint to expand it
3. Click "Try it out"
4. Click "Execute"
5. View the response

### Using curl:

```bash
curl http://localhost:3000/me
```

### Using browser:

Simply navigate to: `http://localhost:3000/me`

### Using Postman:

1. Create a new GET request
2. Set URL to: `http://localhost:3000/me`
3. Send the request

## Development Scripts

| Script          | Description                             |
| --------------- | --------------------------------------- |
| `npm run dev`   | Run in development mode with hot reload |
| `npm run build` | Compile TypeScript to JavaScript        |
| `npm start`     | Run compiled JavaScript in production   |
| `npm run watch` | Watch mode for TypeScript compilation   |
| `npm run clean` | Remove compiled files                   |

## Error Handling

The API includes comprehensive error handling with TypeScript type guards:

- **Cat Facts API Failure:** Returns a fallback message if the external API is unavailable
- **Network Timeouts:** 5-second timeout on external API calls
- **Type Safety:** Runtime type checking with TypeScript
- **Invalid Requests:** Proper 404 responses for unknown endpoints
- **Server Errors:** Graceful 500 responses with error logging
