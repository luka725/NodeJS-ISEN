const auth = require('../auth/auth');
const { Country } = require('../db/sequelize');

module.exports = (app) => {
  app.get('/api/countries/:id', auth, (req, res) => {
    Country.findByPk(req.params.id)
      .then(country => {
        if (!country) return res.status(404).json({ message: "Country not found." });
        res.status(200).json(country);
      })
      .catch(error => {
        console.error("GET BY ID ERROR:", error);
        res.status(500).json({ message: "Error fetching country." });
      });
  });
};
