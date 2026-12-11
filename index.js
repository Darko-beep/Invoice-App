// creating a server 
//http
const http = require('http');


const server = http.createServer((req,res)=>{
    // console.log(req.url);
    // res.end('hello world');

    // routing in node.js
    const { url } = req;
     console.log(url);
     if(url === '/') {
     res.end('Hello From Node.js');
     } else if (url === '/contact') {
    res.end('The Contact Page');
    } else if (url === '/about') {
    res.end('The About Page');
    } else {
    res.writeHead(404)
    res.end('Not Found');
    }
 });

const PORT = 3000;

server.listen(PORT, () => {
    console.log('Server is Live');
});