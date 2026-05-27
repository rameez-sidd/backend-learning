const url = require('url');

const myUrl = new URL('https://mywebsite.com:8000/hello.html?id=100&status=active');

// Serialized URL
console.log(myUrl.href);
console.log(myUrl.toString());

// Host (root domain)
console.log(myUrl.host);

// Hostname
console.log(myUrl.hostname);

// pathname
console.log(myUrl.pathname);

// Serialized Query
console.log(myUrl.search);

// Params object
console.log(myUrl.searchParams);

// Add params
myUrl.searchParams.append('abc', '123');
console.log(myUrl.searchParams);
myUrl.searchParams.sort();
console.log(myUrl.searchParams);
console.log(myUrl.href)


// Loop thorugh params
myUrl.searchParams.forEach((val, name) => {
    console.log(`${name} : ${val}`);
});