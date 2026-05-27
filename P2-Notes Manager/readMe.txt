setting up parsers for form:
    app.use(express.json());
    app.use(express.urlencoded({ extended : true }));

setting up ejs for ejs pages:
    install ejs from npm 
    setup ejs as a view engine

setting up public static files
    app.use(express.static(path.join(__dirname, 'public')));

dynamic routing
    dynamic routing
    how to get data coming from frontend at backend route