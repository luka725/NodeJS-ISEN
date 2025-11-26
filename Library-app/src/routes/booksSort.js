const { Book } = require('../db/sequelize')

module.exports = (app) => {
    app.get('/api/sorted/:field', (req, res) => {
        const allowed = ['title', 'author', 'genre', 'publicationYear', 'createdAt']
        const field = req.params.field

        if (!allowed.includes(field)) {
            return res.status(400).json({ message: 'Invalid sort field. Allowed fields are: title, author, genre, publicationYear, createdAt' })
        }

        Book.findAll({
            order: [[field, 'ASC']]
        })
        .then(books => {
            res.json({ message: `Books sorted successfully by ${field} in ascending order.`, data: books })
        })
        .catch(err => {
            console.error('Error sorting books:', err)
            res.status(500).json({ message: 'Error sorting books due to a server failure.' })
        })
    })
}