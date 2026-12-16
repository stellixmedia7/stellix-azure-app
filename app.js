const http = require('http'); http.createServer((req, res) => { res.end('hello from azure'); }).listen(process.env.PORT || 3000);
