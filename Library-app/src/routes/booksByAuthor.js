const { Book } = require('../db/sequelize')

module.exports = (app) => {
    app.get('/api/author/:author', (req, res) => {
        const authorName = req.params.author

        Book.findAll({
            where: { author: authorName }
        })
        .then(books => {
            if (books.length === 0) {
                const message = `No books found for author: ${authorName}.`
                // Use 404 since a specific resource (books by this author) was not found.
                return res.status(404).json({ message, data: [] })
            }
            
            const message = `${books.length} book(s) found for author: ${authorName}.`
            res.json({ message, data: books })
        })
        .catch(err => {
            console.error('Error retrieving books by author:', err)
            // Use 500 for true server/database failure.
            res.status(500).json({ message: 'Error retrieving books by author due to a server failure.' })
        })
    })
}