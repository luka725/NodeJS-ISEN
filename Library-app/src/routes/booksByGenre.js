const { Book } = require('../db/sequelize')

module.exports = (app) => {
    app.get('/api/genre/:genre', (req, res) => {
        const genreName = req.params.genre

        Book.findAll({
            where: { genre: genreName }
        })
        .then(books => {
            if (books.length === 0) {
                const message = `No books found in the genre: ${genreName}. Try another genre.`
                // Use 404 since a specific resource (books by this genre) was not found.
                return res.status(404).json({ message, data: [] })
            }
            
            const message = `${books.length} book(s) found in the genre: ${genreName}.`
            res.json({ message, data: books })
        })
        .catch(err => {
            console.error('Error retrieving books by genre:', err)
            // Use 500 for true server/database failure.
            res.status(500).json({ message: 'Error retrieving books by genre due to a server failure.' })
        })
    })
}