const express = require('express');
const app = express();
const router = express.Router();
const port = 3000;

router.use((req, res, next) => {
    console.log(`Time : ${Date.now()}`);
    next();
})

const verifying = (req, res, next) => {
    console.log('Verified');
    next();
}



router.get('/', (req, res) => {
    res.status(200).send('Welcome to the homepage');
})
router.get('/about', verifying, (req, res) => {
    res.status(200).send('Welcome to the about page');
})

router.get('/profile', (req, res) => {
    res.status(200).send('Welcome to the profile page');
})

router.get('/contact', (req, res) => {
    res.status(200).send('Welcome to the contact page');
})

router.get('/blog', verifying, (req, res) => {
    res.status(200).send('Welcome to the blog page');
})

router.get('/api', (req, res) => {
    res.status(200).send('Welcome to the api page');
})

router.get('/posts', verifying,  (req, res) => {
    res.status(200).send('Welcome to the post page');
})

router.get('/projects', (req, res) => {
    res.status(200).send('Welcome to the projects page');
})

// mount the router on app
app.use('/', router);



app.listen(port, () => {
    console.log(`Server running at port ${port}`);
})