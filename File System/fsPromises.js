// const fs = require('fs/promises');

// let content = fs.readFile('file1.txt', 'utf8');
// content.then(
//     (res) => {
//         console.log(res);
//     },
//     (err) => {
//         console.log(err);
//     }
// );

// TO USE ASYNC-AWAIT
// first include "type" : "module" in package.json

import fs from 'fs/promises';
let content = await fs.readFile('file1.txt', 'utf8');
console.log(content);