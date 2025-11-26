const { Book } = require('../db/sequelize')

module.exports = (app) => {
    app.get('/api/recent', (req, res) => {
        Book.findAll({
            // Order books by creation date, descending (most recent first)
            order: [['createdAt', 'DESC']]
        })
        .then(books => {
            const message = `${books.length} recent book(s) retrieved successfully.`
            res.json({ message, data: books })
        })
        .catch(err => {
            console.error('Error retrieving recent books:', err)
            res.status(500).json({ message: 'Error retrieving recent books due to a server failure.' })
        })
    })
}