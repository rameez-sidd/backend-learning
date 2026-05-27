const fs = require('fs');
const path = require('path');

// Make Directory
// fs.mkdir(path.join(__dirname, 'test'), {}, (err) => {
//     if(err){
//         throw err;
//     }
//     console.log('Folder Created');  
// });

// Create and write to file
fs.writeFile('hello.txt', "Hello World", (err) => {
    if (err) {
        throw err;
    }
    console.log('File Written to');
});


// Append to File
fs.appendFile('hello.txt', ". Hey I am Rameez", (err) => {
    if (err) {
        throw err;
    }
    console.log('File Appended to');
});

// Reading a file
fs.readFile('hey.txt', 'utf8', (err, data) => {
    if (err) {
        throw err;
    }
    console.log(data);

    // Renaming a File
    fs.rename('hey.txt', "hey2.txt", (err) => {
        if (err) {
            throw err;
        }
        console.log('File Renamed');
    });
});

// Deleting a file
fs.unlink('delete.txt', (err) => {
    if(err){
        console.error(err);
    }
    console.log('File deleted');
});

