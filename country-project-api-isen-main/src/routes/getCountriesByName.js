const auth = require('../auth/auth');
const { Country } = require('../db/sequelize');
const { Op } = require('sequelize');

module.exports = (app) => {
  app.get('/api/countries', auth, (req, res) => {
    const name = req.query.name || "";
    const limit = parseInt(req.query.limit) || 10;

    if (name.length < 2) {
      return res.status(400).json({ message: "Search term must have at least 2 characters." });
    }

    Country.findAll({
      where: { name: { [Op.like]: `%${name}%` } },
      order: [['name', 'ASC']],
      limit: limit
    })
    .then(countries => res.status(200).json(countries))
    .catch(error => {
      console.error("SEARCH ERROR:", error);
      res.status(500).json({ message: "Server error while searching countries." });
    });
  });
};
