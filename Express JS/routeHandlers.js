const express = require('express')
const app = express()
const port = 3000

app.get('/example/a', (req, res) => {
    res.send('Hello from A!');
});

// Multiple Callbacks
app.get('/example/b', (req, res, next) => {
    // Will be doing something here
    console.log('The response will be sent by the next function');
    next();
}, (req, res) => {
    res.send('Hello from B!');
});

// Using next() function
app.get('/user/:id', (req, res, next) => {
    const userId = req.params.id;
    if(userId == 0){
        next('route');    // Skip the remaining route handlers
    }
    else{
        next();          // Pass control to the next handler
    }
    
}, (req, res) => {
    res.send('Regular user route');
});

app.get('/user/:id', (req, res, next) => {
    res.send('Special user route'); 
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
})