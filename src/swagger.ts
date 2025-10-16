import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'My Profile API',
      version: '1.0.0',
      description:
        'A RESTful API that returns user profile information along with dynamic cat facts fetched from an external API. Built with Node.js, Express, and TypeScript.',
      contact: {
        name: 'Emmanuel Oguneko',
        email: 'emmanuelogunke@gmail.com',
      },
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server',
      },
      {
        url: 'http://18.118.187.222:3000',
        description: 'Production server',
      },
    ],
    tags: [
      {
        name: 'Profile',
        description: 'User profile endpoints',
      },
    ],
    components: {
      schemas: {
        UserProfile: {
          type: 'object',
          properties: {
            email: {
              type: 'string',
              format: 'email',
              example: 'emmanuelogunke@gmail.com',
              description: 'User email address',
            },
            name: {
              type: 'string',
              example: 'Emmanuel Oguneko',
              description: 'User full name',
            },
            stack: {
              type: 'string',
              example: 'Node.js/Express/TypeScript',
              description: 'Backend technology stack',
            },
          },
          required: ['email', 'name', 'stack'],
        },
        SuccessResponse: {
          type: 'object',
          properties: {
            status: {
              type: 'string',
              enum: ['success'],
              example: 'success',
              description: 'Response status',
            },
            user: {
              $ref: '#/components/schemas/UserProfile',
            },
            timestamp: {
              type: 'string',
              format: 'date-time',
              example: '2025-10-15T12:34:56.789Z',
              description: 'Current UTC timestamp in ISO 8601 format',
            },
            fact: {
              type: 'string',
              example: 'Cats have over 20 vocalizations, including the purr, meow, and hiss.',
              description: 'Random cat fact from external API',
            },
          },
          required: ['status', 'user', 'timestamp', 'fact'],
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            status: {
              type: 'string',
              enum: ['error'],
              example: 'error',
              description: 'Error status',
            },
            message: {
              type: 'string',
              example: 'Internal server error occurred',
              description: 'Error message',
            },
            timestamp: {
              type: 'string',
              format: 'date-time',
              example: '2025-10-15T12:34:56.789Z',
              description: 'Error timestamp',
            },
          },
          required: ['status', 'message', 'timestamp'],
        },
        HealthResponse: {
          type: 'object',
          properties: {
            status: {
              type: 'string',
              example: 'healthy',
              description: 'Health status',
            },
            timestamp: {
              type: 'string',
              format: 'date-time',
              example: '2025-10-15T12:34:56.789Z',
              description: 'Current timestamp',
            },
          },
          required: ['status', 'timestamp'],
        },
      },
    },
  },
  apis: ['./src/server.ts'],
};

export const swaggerSpec = swaggerJsdoc(options);
