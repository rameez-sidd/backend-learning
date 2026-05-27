const express = require('express')
const app = express()
const port = 3000

// sending request on root URL
app.get('/', (req, res) => {
  res.send('This is Homepage');
})

app.get('/about', (req, res) => {
  res.send('About Me');
})

app.get('/contact', (req, res) => {
  res.send('Contact me');
})

app.get('/blog', (req, res) => {
  res.send('Blogs!!');
})

app.get('/blog/intro-to-python', (req, res) => {
  res.send('This is a blog on topic : intro-to-python');
})
app.get('/blog/intro-to-java', (req, res) => {
  res.send('this is a blog on topic : intro-to-java');
})

// Route Params
app.get('/blog/:blogTitle', (req, res) => {
  res.send(`this is a blog on topic : ${req.params.blogTitle}`);
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
})