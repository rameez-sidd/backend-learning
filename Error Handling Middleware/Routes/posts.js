const express = require('express');
const router = express.Router();

let posts = [
    { id : 1, title : 'Post-1' },
    { id : 2, title : 'Post-2' },
    { id : 3, title : 'Post-3' },
    { id : 4, title : 'Post-4' },
    { id : 5, title : 'Post-5' },
    { id : 6, title : 'Post-6' },
    { id : 7, title : 'Post-7' },
    { id : 8, title : 'Post-8' },
    { id : 9, title : 'Post-9' },
    { id : 10, title : 'Post-10' },
    { id : 11, title : 'Post-11' },
    { id : 12, title : 'Post-12' },
];

// getting all the posts
router.get('/', (req, res) => {
    const limit = parseInt(req.query.limit);

    // checking limit is a valid number and positive as well
    if(!isNaN(limit) && limit>0){
        res.status(200).json(posts.slice(0,limit));   // getting posts to a certain limit (USING REQUEST QUERY)
    } else {
        res.status(200).json(posts);
    }
});

// getting a certain post
router.get('/:id', (req, res, next) => {
    const id = parseInt(req.params.id);
    const post = posts.find((post) => post.id === id);   // finding that post

    if(!post){    // if doesn't exist
        const error = new Error(`A post with the id of ${id} was not found`);
        error.status = 404;
        return next(error);
    } else {
        res.status(200).json(post);
    }

});

module.exports = router;