const { Book } = require('../db/sequelize')
const auth = require('../auth/auth'); // Import the authentication middleware

module.exports = (app) => {
    // NOTE: GET routes are typically not protected by authentication 
    // unless you are retrieving sensitive or personalized data.
    // If you want this route to be public, remove the 'auth' middleware.
    app.get('/api/books/:id', auth, (req, res) => {
        const bookId = req.params.id

        Book.findByPk(bookId)
            .then(book => {
                if (book === null) {
                    const message = `The book with ID ${bookId} was not found. Try another ID.`
                    return res.status(404).json({ message })
                }
                
                const message = `The book "${book.title}" (ID ${book.id}) has been successfully retrieved.`
                res.json({ message, data: book })
            })
            .catch(err => {
                console.error('Error retrieving book by ID:', err)
                const message = 'The book could not be retrieved due to a server error. Please try again later.'
                res.status(500).json({ message, error: err.message })
            })
    })
}