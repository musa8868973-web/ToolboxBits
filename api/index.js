// Vercel serverless function entrypoint — forwards all /api/* requests to the Express app
import app from '../backend/src/server.js';

export default app;
