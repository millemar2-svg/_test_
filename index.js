const http = require('http');

const server = http.createServer((req, res) => {
    // 1. Set the response header to plain text
    res.setHeader('Content-Type', 'text/plain');

    // 2. Logic: Check the request method or path
    if (req.method === 'POST') {
        res.statusCode = 200;
        res.end('You sent a POST request! Here is your text response.');
    } else if (req.method === 'GET' && req.url === '/secret') {
        res.statusCode = 200;
        res.end('You found the secret GET route! Sending text back.');
    } else {
        res.statusCode = 200;
        res.end('Request received. Send a POST or visit /secret for a special message.');
    }
});

// Use the port provided by the hosting service, or 3000 for local testing
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
