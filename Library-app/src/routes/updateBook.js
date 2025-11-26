const { Book } = require('../db/sequelize'); 
const { ValidationError, UniqueConstraintError } = require('sequelize');
const auth = require('../auth/auth'); // Import the authentication middleware
 
module.exports = (app) => {
  // Add the 'auth' middleware here to protect the PUT endpoint
  app.put('/api/books/:id', auth, (req, res) => {
    const id = req.params.id;
    
    Book.update(req.body, {
      where: { id: id }
    })
    .then(() => {
      // After updating, retrieve the refreshed book data to return to the client
      return Book.findByPk(id);
    })
    .then(book => {
      if (!book) {
        const message = 'The requested book does not exist. Try another ID';
        // The user tried to update a non-existent book
        return res.status(404).json({ message });
      }

      const message = `The book ${book.title} was successfully updated.`;
      res.json({ message, data: book });
    })
    .catch(err => {
      if (err instanceof ValidationError) {
        const errors = err.errors.map(error => error.message);
        const message = `Validation failed for the update. Please check the following issues: ${errors.join(', ')}`;
        return res.status(400).json({ message, errors });
      }

      if (err instanceof UniqueConstraintError) {
          // This typically happens if the user tries to update the ISBN to one that already exists
          const message = `The provided ISBN is already in use by another book. Please use a unique ISBN.`;
          return res.status(409).json({ message, data: err.errors.map(e => e.message) }); 
      }

      console.error('Error updating book:', err);
      const message = 'The book could not be updated due to an unexpected server error. Please try again later.';
      res.status(500).json({ message, data: err.message });
    });
  });
};