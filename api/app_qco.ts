import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { timeout } from 'hono/timeout'
import qcoRouter from './routes/qco'
import countboardRoutes from './routes/countboardRoutes'
import cooisDataRouter from './routes/cooisDataRoutes'
import routingDataRouter from './routes/routingDataRoutes'
import userRoutes from './routes/userRoutes'

const app = new Hono()

app.use('/api/*', cors({ origin: '*' }), timeout(120000))
app.route('/api/qco/api', qcoRouter)
app.route('/api/countboards', countboardRoutes)
app.route('/api/coois-data', cooisDataRouter)
app.route('/api/routing-data', routingDataRouter)
app.route('/api/users', userRoutes)

export default app

