import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { timeout } from 'hono/timeout'
import qcoRouter from './routes/qco'
import authRoutes from './routes/authRoutes'
import countboardRoutes from './routes/countboardRoutes'
import cooisDataRouter from './routes/cooisDataRoutes'
import routingDataRouter from './routes/routingDataRoutes'
import userRoutes from './routes/userRoutes'

const app = new Hono()
const corsOrigin = process.env.CORS_ORIGIN || process.env.NEXT_PUBLIC_GRAFANA_HOST || 'http://localhost:3000'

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
//app.use('/api/*', cors({ origin: '*' }), timeout(120000))
app.route('/api/auth', authRoutes)
app.route('/api/qco/api', qcoRouter)
app.route('/api/countboards', countboardRoutes)
app.route('/api/coois-data', cooisDataRouter)
app.route('/api/routing-data', routingDataRouter)
app.route('/api/users', userRoutes)

export default app
