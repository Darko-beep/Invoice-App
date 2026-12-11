const express = require('express');
const morgan = require('morgan');

const app = express();
app.use(morgan('dev'));

app.get('/', (req, res) => {
    res.send('Hello, World!');
});

app.get('/contact', (req, res) => {
    res.send('Contact Page');
});

app.get('/about', (req, res) => {
    res.send('About Page');
});

// app.get('*', (req, res) => {
//     res.status(404).send('404 Not Found');
// });


const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});