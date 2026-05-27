const http = require('http');

// Create Server
http.createServer((req, res) => {
    // Write response
    res.write('Hello World');
    res.end();
})
.listen(5000, () => {
    console.log('Serve running at port 5000....')
});