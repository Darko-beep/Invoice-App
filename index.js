// creating a server 
//http
const http = require('http');


const server = http.createServer((req,res)=>{
    console.log(req.url);
    res.end('hello world');
});

const PORT = 3000;

server.listen(PORT, () => {
    console.log('Server is Live');
});