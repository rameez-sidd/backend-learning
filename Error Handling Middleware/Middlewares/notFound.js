const notFound = (req, res, next) => {
    const error = new Error('404 NOT FOUND');
    error.status = 404;
    return next(error);
}

module.exports = notFound;