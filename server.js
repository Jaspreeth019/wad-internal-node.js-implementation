const http = require('http');
const os = require('os');
const path = require('path');
const fs = require('fs');
const EventEmitter = require('events');

const emitter = new EventEmitter();

// Event listener
emitter.on('log', (message) => {
    console.log("EVENT LOG:", message);
});

const server = http.createServer((req, res) => {

    emitter.emit('log', "Request received for " + req.url);

    // Ignore favicon request
    if (req.url === '/favicon.ico') {
        res.writeHead(204);
        return res.end();
    }

    // HTTP MODULE
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        return res.end("HTTP Module Example: Server is running");
    }

    // OS MODULE
    else if (req.url === '/os') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });

        return res.end(
            "OS Module Example:\n" +
            "Platform: " + os.platform() + "\n" +
            "CPU: " + os.arch() + "\n" +
            "Free Memory: " + os.freemem() + "\n" +
            "Total Memory: " + os.totalmem() + "\n" +
            "Uptime: " + os.uptime() + " seconds"
        );
    }

    // PATH MODULE
    else if (req.url === '/path') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });

        const filePath = path.join(__dirname, 'files', 'demo.txt');

        return res.end(
            "Path Module Example:\n" +
            "Full Path: " + filePath + "\n" +
            "Directory: " + path.dirname(filePath) + "\n" +
            "File Name: " + path.basename(filePath) + "\n" +
            "Extension: " + path.extname(filePath)
        );
    }

    // FILE SYSTEM MODULE
    else if (req.url === '/file') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });

        fs.writeFileSync('demo.txt', 'Hello from Node.js File System');

        const data = fs.readFileSync('demo.txt', 'utf8');

        return res.end(
            "FS Module Example:\n" +
            "File Content: " + data
        );
    }

    // EVENT MODULE
    else if (req.url === '/event') {
        emitter.emit('log', "Custom event triggered");

        res.writeHead(200, { 'Content-Type': 'text/plain' });
        return res.end("Event Module Example: Event triggered");
    }

    // 404
    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        return res.end("Page Not Found");
    }
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});