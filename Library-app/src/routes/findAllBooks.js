const { Book } = require('../db/sequelize')
const { Op } = require('sequelize')
const auth = require('../auth/auth'); // Import the authentication middleware

module.exports = (app) => {
    // Add the 'auth' middleware here to protect the GET endpoint
    app.get('/api/books', auth, (req, res) => {
        const { title } = req.query
        
        const limit = parseInt(req.query.limit, 10) || 5
        const MIN_SEARCH_LENGTH = 2

        let searchOptions = {
            order: [['title', 'ASC']], 
            limit: limit
        }

        if (title) {
            if (title.length < MIN_SEARCH_LENGTH) {
                const message = `The search term must contain at least ${MIN_SEARCH_LENGTH} characters.`
                return res.status(400).json({ message })
            }

            searchOptions.where = {
                title: { [Op.like]: `%${title}%` }
            }
        }

        Book.findAll(searchOptions)
            .then(books => {
                let message
                if (title) {
                    message = `${books.length} book(s) found matching ${title}, limited to ${limit} results.`
                } else {
                    message = `The list of books has been successfully retrieved (sorted alphabetically, limited to ${limit} results).`
                }
                res.json({ message, data: books })
            })
            .catch(error => {
                console.error('Book retrieval failed:', error)
                const message = 'Book retrieval failed due to a server error. Please try again later.'
                res.status(500).json({ message, error: error.message })
            })
    })
}