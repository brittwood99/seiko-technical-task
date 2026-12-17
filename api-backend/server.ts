import express, { NextFunction, Request, Response } from 'express';
import path from 'node:path';
import internalRoutes from './internal';
import countryRoutes from './external/countries';
import weatherRoutes from './external/weather';

// loading .env variables
let envLoaded = false;
for (const envPath of [
  path.resolve(import.meta.dirname, '.env'),
  path.resolve(import.meta.dirname, '../.env'),
]) {
  try {
    process.loadEnvFile(envPath);
    envLoaded = true;
  } catch {
  }
}
if (!envLoaded) {
  console.warn('No .env file found; external API routes require OPEN_WEATHER_KEY and REST_COUNTRIES_KEY');
}

//list constants and react UI

const app = express();
const PORT = Number(process.env.PORT ?? 3000);
const HOST = '0.0.0.0';
const uiDist = path.resolve(import.meta.dirname, '../ui-frontend/dist');

//configure backend

app.use(express.json());

app.get('/api/ping', (_req: Request, res: Response) => {
  res.status(200).json({ success: true, message: 'API is up and running' });
});

//configure routes

app.use('/api/cities', internalRoutes());
app.use('/api', countryRoutes());
app.use('/api', weatherRoutes());

//configure ui

app.use(express.static(uiDist));
app.use((req: Request, res: Response, next: NextFunction) => {
  if (req.method === 'GET' && !req.path.startsWith('/api')) {
    res.sendFile(path.join(uiDist, 'index.html'));
    return;
  }
  next();
});

//listen

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});

export default app;
