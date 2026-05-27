const express = require('express');
const posts = require('./routes/posts');
const books = require('./routes/books')
const app = express();
const port = 3000;

app.use('/api/posts', posts);
app.use('/api/books', books);
app.get('/', (req, res) => {
    res.send('Welcome to the homepage');
})

app.listen(port, () => {
    console.log(`Server running at port ${port}`);
})

