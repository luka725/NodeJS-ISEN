const { Book } = require('../db/sequelize')

module.exports = (app) => {
    app.get('/api/count', (req, res) => {
        Book.count()
        .then(count => {
            // Book.count() typically returns 0 or a number, it shouldn't be undefined on success.
            // If the database connection is successful, a count is returned.
            
            const message = `Total book count retrieved successfully. There are ${count} books.`
            res.json({ message, data: count })
        })
        .catch(err => {
            console.error('Error retrieving book count:', err)
            // Use 500 for true server/database failure.
            res.status(500).json({ message: 'Error retrieving book count due to a server failure.' })
        })
    })
}