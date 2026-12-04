const http = require('http')
const path = require('path')
const fs = require('fs')
const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.jsonld': 'application/ld+json',
  '.rq': 'application/sparql-query',
  '.ttl': 'text/turtle',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
  '.png': 'image/png',
  '.jpg': 'image/jpg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
  '.mp4': 'video/mp4',
  '.woff': 'application/font-woff',
  '.woff2': 'font/woff2',
  '.ttf': 'application/font-ttf',
  '.eot': 'application/vnd.ms-fontobject',
  '.otf': 'application/font-otf',
  '.wasm': 'application/wasm'
}

http.createServer(function (req, res) {
  const url = new URL(req.url, 'http://localhost')
  let pathname
  try {
    pathname = decodeURIComponent(url.pathname)
  } catch {
    res.writeHead(400).end()
    return
  }
  const target = path.resolve(__dirname, '.' + pathname)
  if (target !== __dirname && !target.startsWith(__dirname + path.sep)) {
    res.writeHead(404).end()
    return
  }
  fs.stat(target, (error, stats) => {
    if (!error && stats.isDirectory() && !url.pathname.endsWith('/')) {
      res.writeHead(301, { Location: url.pathname + '/' + url.search }).end()
      return
    }
    const filePath = !error && stats.isDirectory() ? path.join(target, 'index.html') : target
    serve(filePath, res)
  })
}).listen(process.env.AETERNI_PREVIEW_PORT || 8080, '127.0.0.1')

function serve (filePath, res) {
  const extname = path.extname(filePath).toLowerCase()
  const contentType = mimeTypes[extname] || 'application/octet-stream'
  fs.readFile(filePath, function (error, content) {
    if (error) {
      if (error.code === 'ENOENT') {
        fs.readFile(path.join(__dirname, '404.html'), function (error, content) {
          res.writeHead(404, { 'Content-Type': 'text/html' })
          res.end(error ? 'Page not found' : content)
        })
      } else {
        res.writeHead(500)
        res.end('Sorry, check with the site admin for error: ' + error.code + ' ..\n')
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentType })
      res.end(content, 'utf-8')
    }
  })
}
