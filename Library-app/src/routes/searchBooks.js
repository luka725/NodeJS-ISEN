const { Book } = require('../db/sequelize')
const { Op } = require('sequelize')

module.exports = (app) => {
    app.get('/api/search', (req, res) => {
        const { title } = req.query
        const limit = parseInt(req.query.limit, 10) || 5

        if (!title) {
            return res.status(400).json({ message: 'Missing required search parameter: title.' })
        }
        
        if(title.length < 2){
            return res.status(400).json({ message: 'Title mus be contains at list 2 letter' })
        }

        Book.findAll({
            where: {
                title: { [Op.like]: `%${title}%` }
            },
            order: ['title'],
            limit: limit
        })
        .then(books => {
            const message = `${books.length} book(s) found matching ${title}.`
            res.json({ message, data: books })
        })
        .catch(error => {
            console.error(error)
            res.status(500).json({ message: 'Search failed due to a server error.' })
        })
    })
}