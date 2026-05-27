const express = require('express')
const app = express()
const port = 3000

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({extended : false}));

let posts = [
    { id : 1, title : 'Post-1' },
    { id : 2, title : 'Post-2' },
    { id : 3, title : 'Post-3' },
];

// getting all the posts
app.get('/api/posts', (req, res) => {
    const limit = parseInt(req.query.limit);

    // checking limit is a valid number and positive as well
    if(!isNaN(limit) && limit>0){
        res.status(200).json(posts.slice(0,limit));   // getting posts to a certain limit (USING REQUEST QUERY)
    } else {
        res.status(200).json(posts);
    }
});

// getting a certain post
app.get('/api/posts/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const post = posts.find((post) => post.id === id);   // finding that post

    if(!post){    // if doesn't exist
        res.status(404).json({msg : `A psot with the id of ${id} was not found`});
    } else {
        res.status(201).json(post);
    }

});

// Create new post
app.post('/api/posts', (req, res) => {
  const newPost = {
    id: posts.length + 1,
    title : req.body.title
  };

  if(!newPost.title){
    return res.status(400).json({msg : 'Please include a title'});
  }
  posts.push(newPost);
  res.status(201).json(posts);

});

// Update a post
app.put('/api/posts/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts.find((post) => post.id === id);

  if(!post){
    return res.status(404).json({msg : `A psot with the id of ${id} was not found`});
  }
  post.title = req.body.title;
  res.status(200).json(posts);

});

// Delete a post
app.delete('/api/posts/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts.find((post) => post.id === id);

  if(!post){
    return res.status(404).json({msg : `A psot with the id of ${id} was not found`});
  }
  posts = posts.filter((post) => post.id !== id);
  res.status(200).json(posts);

});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
})