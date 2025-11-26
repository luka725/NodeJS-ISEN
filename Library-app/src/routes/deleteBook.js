const { Book } = require('../db/sequelize')
const auth = require('../auth/auth'); // Import the authentication middleware

module.exports = (app) => {
    // Apply the 'auth' middleware here to protect the DELETE endpoint
    app.delete('/api/books/:id', auth, (req, res) => {
        const bookId = req.params.id

        Book.findByPk(bookId)
            .then(book => {
                if (book === null) {
                    const message = `The book with ID ${bookId} was not found. Try another ID.`
                    return res.status(404).json({ message })
                }

                // Store the deleted book instance before destruction
                const bookDeleted = book;
                
                // Destroy the book record
                return Book.destroy({
                    where: { id: bookId }
                })
                .then(() => {
                    const message = `The book "${bookDeleted.title}" (ID ${bookDeleted.id}) has been successfully deleted.`
                    res.json({ message, data: bookDeleted })
                })
            })
            .catch(err => {
                console.error('Error deleting book:', err)
                const message = 'The book could not be deleted due to a server error.'
                res.status(500).json({ message, error: err.message })
            })
    })
}