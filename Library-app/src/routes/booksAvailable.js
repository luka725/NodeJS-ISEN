const { Book } = require('../db/sequelize')

module.exports = (app) => {
    app.get('/api/available', (req, res) => {
        Book.findAll({
            where: { isAvailable: true }
        })
        .then(books => {
            if (books.length === 0) {
                const message = 'No books are currently available in stock.'
                // Use 200 OK for successful query returning no data, as the query executed correctly.
                return res.json({ message, data: [] })
            }
            
            const message = `${books.length} available book(s) retrieved successfully.`
            res.json({ message, data: books })
        })
        .catch(err => {
            console.error('Error retrieving available books:', err)
            // Use 500 for true server/database failure.
            res.status(500).json({ message: 'Error retrieving available books due to a server failure.' })
        })
    })
}