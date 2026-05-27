const path = require('path');
const notFound = (req, res, next) => {
    const err = new Error('404 Not Found')
    err.status = 404;
    res.sendFile(path.join(__dirname, '../public', 'notFound.html'));
}

module.exports = notFound;