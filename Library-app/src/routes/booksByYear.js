const { Book } = require('../db/sequelize')

module.exports = (app) => {
    app.get('/api/year/:year', (req, res) => {
        const publicationYear = req.params.year

        if (isNaN(publicationYear) || publicationYear.length !== 4) {
             const message = 'Invalid year format. Please provide a 4-digit year.'
             return res.status(400).json({ message })
        }

        Book.findAll({
            where: { publicationYear: publicationYear }
        })
        .then(books => {
            if (books.length === 0) {
                const message = `No books found for publication year: ${publicationYear}.`
                return res.status(404).json({ message, data: [] })
            }
            
            const message = `${books.length} book(s) found for the year ${publicationYear}.`
            res.json({ message, data: books })
        })
        .catch(err => {
            console.error('Error retrieving books by year:', err)
            res.status(500).json({ message: 'Error retrieving books by year due to a server failure.' })
        })
    })
}