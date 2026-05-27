const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.send('This is Homepage');
})


app.get('/users/:userId/books/:bookId', (req, res) => {
    res.send(req.params)
})


// (-) and (.) can be used along with route params
app.get('/flights/:from-:to', (req, res) => {
    res.send(req.params)
})

app.listen(port, () => {
    console.log('Server running ...');
});