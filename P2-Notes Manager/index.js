const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();



// body parser
app.use(express.json());
app.use(express.urlencoded({ extended : true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    fs.readdir('./files', (err, files) => {
        const fileContents = files.map(file => {
            const filePath = path.join(__dirname, 'files',  file);
            return {
              name: file,
              content: fs.readFileSync(filePath, 'utf-8')
            };
          });
        res.render('index', {files : fileContents});
    })
})

app.post('/create', (req, res) => {
    fs.writeFile(`./files/${req.body.title}.txt`, req.body.desc, (err) => {
        res.redirect('/');
    })
})

app.get('/file/:filename', (req, res) => {
    fs.readFile(`./files/${req.params.filename}`, 'utf-8', (err, fileData) => {
        res.render('show', {filename : req.params.filename, fileData : fileData});
    })
})

app.get('/edit/:filename', (req, res) => {
    fs.readFile(`./files/${req.params.filename}`, 'utf-8', (err, fileData) => {
        res.render('edit', {filename : req.params.filename, fileData : fileData});
    })
})


app.post('/edit', (req, res) => {
    fs.rename(`./files/${req.body.prev_title}`, `./files/${req.body.note_title}.txt`, (err) => {
        fs.writeFile(`./files/${req.body.note_title}.txt`, req.body.note_content, (err) => {
            res.redirect('/');
        })
    })
})

app.listen(3000, () => {
    console.log('Server running at port 3000');
})