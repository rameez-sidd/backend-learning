const http = require('http');
const path = require('path');
const fs = require('fs');

const server = http.createServer((req, res) => {
    if(req.url === '/'){
        fs.readFile(path.join(__dirname, 'public', 'home.html'), (err, content) => {
            if(err){
                throw err;
            }
            res.writeHead(200, { 'content-type' : 'text/html' });
            res.end(content);
        });
    }
    if(req.url === '/about'){
        fs.readFile(path.join(__dirname, 'public', 'about.html'), (err, content) => {
            if(err){
                throw err;
            }
            res.writeHead(200, { 'content-type' : 'text/html' });
            res.end(content);
        });
    }

});

const PORT = process.env.PORT || 8080;

server.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}...`);
});