const { createServer } = require('https')
const { parse } = require('url')
const next = require('next')
const fs = require('fs')
const path = require('path')

const dev = process.env.NODE_ENV !== 'production'
const hostname = '0.0.0.0'
const port = 3000

// Read SSL certificates
const httpsOptions = {
  key: fs.readFileSync(path.join(__dirname, '.certs', 'key.pem')),
  cert: fs.readFileSync(path.join(__dirname, '.certs', 'cert.pem')),
}

const app = next({ dev, hostname, port })
const handle = app.getRequestHandler()

app.prepare().then(() => {
  createServer(httpsOptions, async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true)
      await handle(req, res, parsedUrl)
    } catch (err) {
      console.error('Error occurred handling', req.url, err)
      res.statusCode = 500
      res.end('internal server error')
    }
  }).listen(port, hostname, (err) => {
    if (err) throw err
    console.log(`\n🔒 HTTPS Server ready on https://localhost:${port}`)
    console.log(`📱 Access from mobile: https://192.168.0.104:${port}\n`)
    console.log('✅ PWA features enabled!')
    console.log('✅ Service Worker will register')
    console.log('✅ Camera/AR features will work\n')
  })
})
