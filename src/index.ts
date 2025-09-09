import { Hono } from 'hono'

//import routes
import { Routes } from './routes'

const app = new Hono().basePath('/api')

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

// Posts Routes
app.route('/posts', Routes)


export default app
