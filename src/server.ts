import express, { Request, Response } from 'express';
import axios, { AxiosError } from 'axios';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './swagger';

interface UserProfile {
  email: string;
  name: string;
  stack: string;
}

interface SuccessResponse {
  status: 'success';
  user: UserProfile;
  timestamp: string;
  fact: string;
}

interface ErrorResponse {
  status: 'error';
  message: string;
  timestamp: string;
}

interface CatFactApiResponse {
  fact: string;
  length: number;
}

const app = express();
const PORT = parseInt('3000', 10);
const CAT_FACT_API = 'https://catfact.ninja/fact';
const API_TIMEOUT = parseInt('5000', 10);

const userProfile: UserProfile = {
  email: 'emmanuelogunke@gmail.com',
  name: 'Emmanuel Oguneko',
  stack: 'Node.js/Express/TypeScript',
};

app.use(cors());
app.use(express.json());

app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: 'Profile API Documentation',
  }),
);

app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

async function fetchCatFact() {
  try {
    const response = await axios.get<CatFactApiResponse>(CAT_FACT_API, {
      timeout: API_TIMEOUT,
      headers: {
        Accept: 'application/json',
      },
    });

    if (response.data && response.data.fact) {
      return response.data.fact;
    }

    throw new Error('Invalid response format from Cat Facts API');
  } catch (error) {
    const axiosError = error as AxiosError;
    console.error('Error fetching cat fact:', axiosError.message);

    return 'Unable to fetch cat fact at this time. Cats are amazing creatures!';
  }
}

/**
 * @swagger
 * /me:
 *   get:
 *     summary: Get user profile with dynamic cat fact
 *     description: Returns the user's profile information along with a random cat fact fetched from an external API. The timestamp is generated at request time and a fresh cat fact is retrieved for each request.
 *     tags:
 *       - Profile
 *     responses:
 *       200:
 *         description: Successful response with user profile and cat fact
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                   description: Response status indicator
 *                 user:
 *                   type: object
 *                   properties:
 *                     email:
 *                       type: string
 *                       example: emmanuelogunke@gmail.com
 *                       description: User's email address
 *                     name:
 *                       type: string
 *                       example: Emmanuel Oguneko
 *                       description: User's full name
 *                     stack:
 *                       type: string
 *                       example: Node.js/Express/TypeScript
 *                       description: User's backend technology stack
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                   example: 2025-10-15T12:34:56.789Z
 *                   description: Current UTC time in ISO 8601 format
 *                 fact:
 *                   type: string
 *                   example: Cats have over 20 vocalizations, including the purr, meow, and hiss.
 *                   description: Random cat fact from external API
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: Internal server error occurred
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                   example: 2025-10-15T12:34:56.789Z
 */

app.get('/me', async (_req, res: Response<SuccessResponse | ErrorResponse>) => {
  try {
    const catFact: string = await fetchCatFact();

    const timestamp: string = new Date().toISOString();

    const response: SuccessResponse = {
      status: 'success',
      user: userProfile,
      timestamp,
      fact: catFact,
    };

    res.setHeader('Content-Type', 'application/json');
    res.status(200).json(response);
  } catch (error) {
    console.error('Error in /me endpoint:', (error as Error).message);

    res.status(500).json({
      status: 'error',
      message: 'Internal server error occurred',
      timestamp: new Date().toISOString(),
    });
  }
});

app.use((_req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Endpoint not found',
    timestamp: new Date().toISOString(),
  });
});

app.use((err: Error, _req: Request, res: Response) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    status: 'error',
    message: 'Something went wrong',
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, (): void => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Profile endpoint available at: http://localhost:${PORT}/me`);
  console.log(`API Documentation available at: http://localhost:${PORT}/api-docs`);
});
