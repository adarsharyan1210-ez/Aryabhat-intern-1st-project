const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 8000;
const ROOT = __dirname;

const pfxPath = path.join(process.env.TEMP, 'localhost.pfx');

const requestHandler = (req, res) => {
    let filePath = path.join(ROOT, url.parse(req.url).pathname === '/' ? 'index.html' : url.parse(req.url).pathname);
    const ext = path.extname(filePath).toLowerCase();
    const mimeTypes = {
        '.html': 'text/html',
        '.js': 'application/javascript',
        '.css': 'text/css',
        '.json': 'application/json',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.jpeg': 'image/jpeg',
        '.gif': 'image/gif',
        '.svg': 'image/svg+xml',
        '.mp4': 'video/mp4',
        '.webm': 'video/webm',
        '.ico': 'image/x-icon',
        '.woff': 'font/woff',
        '.woff2': 'font/woff2',
        '.ttf': 'font/ttf',
        '.eot': 'application/vnd.ms-fontobject',
        '.pdf': 'application/pdf'
    };

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/html' });
            res.end('<h1>404 Not Found</h1>');
            return;
        }
        res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
        res.end(data);
    });
};

const server = fs.existsSync(pfxPath)
    ? https.createServer({
        pfx: fs.readFileSync(pfxPath),
        passphrase: 'opencode'
    }, requestHandler)
    : http.createServer(requestHandler);

server.listen(PORT, '0.0.0.0', () => {
    console.log(`\n  ✧ HTTPS server running at:`);
    if (fs.existsSync(pfxPath)) {
        console.log(`  → https://localhost:${PORT}`);
        console.log(`  → https://127.0.0.1:${PORT}`);
    } else {
        console.log(`  → http://localhost:${PORT}`);
        console.log(`  → http://127.0.0.1:${PORT}`);
    }
    console.log(`  Serving: ${ROOT}\n`);
});
