const express = require('express')
const app = express()
const port = 3000

app.use(express.static('public'));

// Setting the view engine
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    let siteName = "Presenta";
    const userProfile = {
        name : "Rameez",
        age : 22,
        gender : "Male"
    }
    res.render('index', { siteName, user : userProfile});   
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
