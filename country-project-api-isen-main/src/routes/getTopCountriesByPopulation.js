const auth = require('../auth/auth');
const { Country } = require('../db/sequelize');

module.exports = (app) => {
  app.get('/api/countries/population/top', auth, (req, res) => {
    const limit = parseInt(req.query.limit) || 10;

    Country.findAll({ order: [['population', 'DESC']], limit })
      .then(countries => res.status(200).json(countries))
      .catch(error => {
        console.error("GET TOP ERROR:", error);
        res.status(500).json({ message: "Error fetching top countries." });
      });
  });
};
