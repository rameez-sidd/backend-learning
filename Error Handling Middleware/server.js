const express = require('express');
const posts = require('./Routes/posts');
const errorHandler = require('./Middlewares/error');
const notFound = require('./Middlewares/notFound');
const app = express();
const port = 3000;

// Routes
app.use('/api/posts', posts);
app.get('/', (req, res) => {
    res.send('Welcome to the homepage');
})

// Catching all error middleware
app.use(notFound);

// Error handler
app.use(errorHandler);

app.listen(port, () => {
    console.log(`Server running at port ${port}`);
})

