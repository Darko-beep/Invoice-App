//http
const http = require('http');

// create a server 
const server = http.createServer((req,res)=>{
    // console.log(req.url);
    // res.end('Hello World');
    const url = req.url; 
    console.log(url);
    if (url === '/') {
        res.end('Welcome to the Home Page');
    } else if (url === '/about') {
        res.end('Welcome to the About Page');
    } else {
        res.writeHead(404, {'Content-Type': 'text/plain'});
        res.end('Page Not Found');
    }
})

// port 
server.listen(3000, () => {
    console.log('Server is running on port 3000');
});