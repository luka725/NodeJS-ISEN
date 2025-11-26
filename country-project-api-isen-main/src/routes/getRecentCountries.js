const auth = require('../auth/auth');
const { Country } = require('../db/sequelize');

module.exports = (app) => {
  app.get('/api/countries/recent', auth, (req, res) => {
    const limit = parseInt(req.query.limit) || 5;

    Country.findAll({ order: [['created', 'DESC']], limit })
      .then(countries => res.status(200).json({ data: countries }))
      .catch(error => {
        console.error("GET RECENT ERROR:", error);
        res.status(500).json({ message: "Error fetching recent countries." });
      });
  });
};
