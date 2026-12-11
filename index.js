const express = require('express');
const morgan = require('morgan');

const app = express();
app.use(morgan('dev'));

require('dotenv').config();
require('./lib/dbConnect');

app.set('views', './views');
app.set('view engine', 'ejs');
app.use(express.static('public'));


app.get('/', (req, res) => {
    res.render('index', {message: 'Hello World'});
});

app.get('/contact', (req, res) => {
    res.render('contact', {message: 'Contact Page'});;
});

app.get('/about', (req, res) => {
    res.render('about', {message: 'About Page'});
});

// app.get('*', (req, res) => {
//     res.status(404).send('404 Not Found');
// });


const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});