const { Book } = require('../db/sequelize')

module.exports = (app) => {
    app.get('/api/stats/by-genre', (req, res) => {
        const { fn, col } = require('sequelize')

        Book.findAll({
            // Define the fields to retrieve: the 'genre' itself, and a count of that genre.
            attributes: [
                'genre',
                [fn('COUNT', col('genre')), 'count'] // SQL: COUNT(genre) AS count
            ],
            // Group the results by 'genre' to count unique instances.
            group: ['genre']
        })
        .then(stats => {
            if (stats.length === 0) {
                const message = 'No book data found or no genres defined to generate statistics.'
                // Use 200 OK because the query executed successfully but returned an empty set.
                return res.json({ message, data: [] })
            }
            
            const message = `${stats.length} unique genre statistics retrieved successfully.`
            res.json({ message, data: stats })
        })
        .catch(err => {
            console.error('Error retrieving genre statistics:', err)
            res.status(500).json({ message: 'Error retrieving genre statistics due to a server failure.' })
        })
    })
}