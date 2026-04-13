import app from './app_qco'

const PORT = process.env.BE_QCO_PORT || 9996

// Catch async rejections
process.on('unhandledRejection', (reason: unknown) => {
  console.error('Unhandled Rejection:', reason)
  process.exit(1)
})

// Catch uncaught exceptions
process.on('uncaughtException', (err: Error) => {
  console.error('Uncaught Exception:', err)
  process.exit(1)
})

// Start the Bun server
Bun.serve({
  port: PORT,
  fetch: app.fetch,
  idleTimeout: 130, // Disetel sedikit lebih tinggi dari timeout Hono (120s)
})

console.log(`Server running at http://localhost:${PORT}`)
