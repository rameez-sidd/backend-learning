const express = require('express');
const router = express.Router();

let books = [
    { id : 1, title : 'Book-1' , author : 'Rameez'},
    { id : 2, title : 'Book-2' , author : 'Sahil'},
    { id : 3, title : 'Book-3' , author : 'Akshay'},
    { id : 4, title : 'Book-4' , author : 'Javed'},
    { id : 5, title : 'Book-5' , author : 'Sahil'},
    { id : 6, title : 'Book-6' , author : 'Rameez'},
    { id : 7, title : 'Book-7' , author : 'Sujeet'},
    { id : 8, title : 'Book-8' , author : 'Javed'},
    { id : 9, title : 'Book-9' , author : 'Akshay'},
    { id : 10, title : 'Book-10' , author : 'Raheem'},
    { id : 11, title : 'Book-11' , author : 'Rameez'},
    { id : 12, title : 'Book-12' , author : 'Akshay'},
];

// getting all the books
router.get('/', (req, res) => {
    const limit = parseInt(req.query.limit);

    // checking limit is a valid number and positive as well
    if(!isNaN(limit) && limit>0){
        res.status(200).json(books.slice(0,limit));   // getting books to a certain limit (USING REQUEST QUERY)
    } else {
        res.status(200).json(books);
    }
});


// getting a certain book using its id
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find((book) => book.id === id);   // finding that book

    if(!book){    // if doesn't exist
        res.status(404).json({msg : `A book with the id of ${id} was not found`});
    } else {
        res.status(200).json(book);
    }

});

// getting a certain book using its author
router.get('/:author', (req, res) => {
    const author = req.params.author;
    const book = books.filter((book) => book.author === author);   // finding that book
    

    if(book.length === 0){    // if doesn't exist
        res.status(404).json({msg : `Books written by ${author} was not found`});
    } else {
        res.status(200).json(book);
    }

});

// getting a certain book using its title
router.get('/:title', (req, res) => {
    const title = req.params.title;
    const book = books.find((book) => book.title === title);   // finding that book

    if(!book){    // if doesn't exist
        res.status(404).json({msg : `A psot with the title of ${title} was not found`});
    } else {
        res.status(200).json(book);
    }

});


module.exports = router;