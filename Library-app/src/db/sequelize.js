const { Sequelize, DataTypes } = require('sequelize')
const BookModel = require('../models/book')
const books = require('./books-data')
const UserMoodel = require('../models/user')
const bcrypt = require('bcrypt')

const sequelize = new Sequelize(
    'library',
    'root', 
    '', 
    {
    host: 'localhost',
    dialect: 'mysql',
    logging: false
    }
)

const Book = BookModel(sequelize, DataTypes)
const User = UserMoodel(sequelize, DataTypes)

const initDb = () => {
  return sequelize.sync({force: true}).then(_ => {
    books.map(book => {
      Book.create({
        title: book.title,
        author: book.author,
        isbn: book.isbn,
        publicationYear: book.publicationYear,
        genre: book.genre,
        isAvailable: book.isAvailable
      }).then(book => console.log(book.toJSON()))
    })

    bcrypt.hash('lukas', 10)
    .then(hash => {
      User.create({
        username: 'luka',
        password: hash
      }).then(user => console.log(user.toJSON()))
    })

    console.log('database connected successfully! (sequelize)')
  })
}


module.exports = { 
  initDb, Book, User
}