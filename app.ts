import { Hono } from 'hono';
import router from './routes';
import { cors } from 'hono/cors';
import { timeout } from 'hono/timeout'
import { logger } from 'hono/logger';
// import "reflect-metadata"

const app = new Hono();
const corsOrigin = process.env.CORS_ORIGIN || process.env.NEXT_PUBLIC_GRAFANA_HOST || 'http://localhost:3000';

if (process.env.NODE_ENV === 'development') {
    app.use(logger());
}

app.use('/api/*', cors({ 
    origin: corsOrigin,
    allowHeaders: [
        'Content-Type', 
        'Authorization', 
        'X-Custom-Header',
        'Upgrade-Insecure-Requests'
    ],
    allowMethods: ['POST', 'GET', 'OPTIONS', 'PUT', 'PATCH', 'DELETE'],
    credentials: true,
}), timeout(120000));


app.route('/api', router);

export default app;
