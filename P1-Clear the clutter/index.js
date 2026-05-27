const path = require('path');
const fs = require('fs');
const dir = path.join(__dirname, 'Directory');
fs.readdir(dir, (err, files) => {
    if(err){
        throw new Error(err.message);
    }else{
        files.forEach((file) => {
            let ext = path.extname(file).slice(1);
            fs.mkdir(path.join(dir, ext.toUpperCase()), (err) => {
                if(err){
                    if(err.code === 'EEXIST'){
                        fs.rename(path.join(dir, file), path.join(dir, ext.toUpperCase(), file), () => {
                            console.log('Moved Successfully');
                        });
                    }
                } else{
                    console.log('Created');
                    fs.rename(path.join(dir, file), path.join(dir, ext.toUpperCase(), file), () => {
                        console.log('Moved Successfully');

                    });
                }
            })
        })
    }
});