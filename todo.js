const fs = require('fs');
const path = require('path');
const http = require('http');

const server = http.createServer((req, res) => {
    let filePath = path.join(__dirname,
        req.url === '/' || req.url === '/index'
        ? 'index.htm'
        : req.url
    );

    // Get extension (css, js)
    let ext = path.extname(filePath);

    // Default content type
    let contentType = 'text/html';

    switch (ext) {
        case '.css':
            contentType = 'text/css';
            break;
        case '.js':
            contentType = 'text/javascript';
            break;
       break;
    }

    // Read file
    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/html' });
            return res.end('<h1>404 - File Not Found</h1>');
        }

        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
    });
});

server.listen(5000, () => {
    console.log('server is running on port number 5000');
});
