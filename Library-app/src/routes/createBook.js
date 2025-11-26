const { Book } = require('../db/sequelize');
const { ValidationError, UniqueConstraintError } = require('sequelize');
const auth = require('../auth/auth'); // 1. Import the authentication middleware

module.exports = (app) => {
 // 2. Insert 'auth' middleware before the final route handler function
  app.post('/api/books', auth, (req, res) => {
    Book.create(req.body)
      .then(book => {
        const message = `The book ${book.title} has been successfully created.`;
        res.json({ message, data: book });
      })
      .catch(err => {
        if (err instanceof ValidationError) {
          const errors = err.errors.map(error => error.message);
          const message = `One or more fields are invalid. Please check the following issues: ${errors.join(', ')}`;
          return res.status(400).json({ message, errors });
        }

        if (err instanceof UniqueConstraintError) {
            const message = `The provided ISBN is already in use. Please use a unique ISBN.`;
            return res.status(409).json({ message, data: err.errors.map(e => e.message) }); 
        }

        console.error(err);
        const message = 'The book could not be added due to an unexpected server error. Please try again later.';
        res.status(500).json({ message, data: err.message });
      });
  });
};