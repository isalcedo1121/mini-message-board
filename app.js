const express = require('express');
const app = express();
const path = require('node:path');
const assetsPath = path.join(__dirname, 'public');
const indexRouter = require('./routes/index')

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

const links = [
    { href: '/', text: 'Home' },
    { href: 'new', text: 'New' }
]

app.use(express.static(assetsPath));
app.use(express.urlencoded({ extended: true }));
app.use('/', indexRouter);


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`running localhost server on ${PORT}!!`);
})