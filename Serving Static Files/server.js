const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const notFound = require('./middleware/notFound');

app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html')); 
})

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'about.html')); 
})

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'contact.html')); 
})

app.use(notFound);

app.listen(3000, () => {
    console.log('Server listening at 3000');
})