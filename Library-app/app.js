const express = require('express')
const favicon = require('serve-favicon')
const morgan = require('morgan')
const bodyParser = require('body-parser')
const db = require('./src/db/sequelize')

const app = express()
const port = 3000

app
    .use(favicon(__dirname+'/favicon.ico'))
    .use(morgan('dev'))
    .use(bodyParser.json())

db.initDb()

require('./src/routes/findAllBooks')(app)
require('./src/routes/findBookByPk')(app)
require('./src/routes/createBook')(app)
require('./src/routes/updateBook')(app)
require('./src/routes/deleteBook')(app)
require('./src/routes/booksByAuthor')(app)
require('./src/routes/booksByGenre')(app)
require('./src/routes/booksByYear')(app)
require('./src/routes/booksAvailable')(app)
require('./src/routes/searchBooks')(app)
require('./src/routes/recentBooks')(app)
require('./src/routes/booksSort')(app)
require('./src/routes/booksCount')(app)
require('./src/routes/booksCountByGenre')(app)
require('./src/routes/login')(app)


app.use(({res}) => {
    const message = 'Unable to find ressource asked ! you can try another URL.'
    res.status(404).json({message})
})

app.listen(port, () => {
    console.log(`\n API is running on : http://localhost:${port} (app.js)`)
})