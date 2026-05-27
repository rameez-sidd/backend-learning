const express = require('express');
const app = express();
const port = 3000

// with no mount path  (runs for every incoming request to any route)
app.use((req, res, next) => {
    console.log('Time : ', Date.now());
    next();
})

// with mounted path  (runs for incoming request to a particular path)
app.use('/user/:id', (req, res, next) => {
    console.log('Request Type : ', req.method);
    next();
})

// series of middleware
app.use('/post/:id', (req, res, next) => {
    console.log('Request URL : ', req.originalUrl);
    next();
}, (req, res, next) => {
    console.log('Request Type : ', req.method);
    next();
})



// skipping rest of middlewares (use next('route'))   (works only with app.METHOD)
app.get('/book/:id', (req, res, next) => {
    if (req.params.id === '0'){
        next('route');
    } 
    else{
        next();
    }
}, (req, res, next) => {
    res.send('regular')
})

app.get('/book/:id', (req, res, next) => {
    res.send('special')
})



// router and its handler
app.get('/user/:id', (req, res, next) => {
    res.send('USER');
})

app.get('/about', (req, res) => {
    res.send('ABOUT ME');
})

app.get('/post/:id', (req, res) => {
    res.send(`Post : ${req.params.id}`);
})



app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
})