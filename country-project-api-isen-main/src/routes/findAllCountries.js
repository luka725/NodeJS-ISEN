const auth = require('../auth/auth');
const { Country } = require('../db/sequelize');
const { Op } = require('sequelize');

module.exports = (app) => {
  app.get('/api/countries', auth, (req, res) => {
    const { name, limit } = req.query;
    const where = {};
    if (name) where.name = { [Op.like]: `%${name}%` };

    Country.findAll({ where, order: [['population', 'DESC']], limit: limit ? parseInt(limit, 10) : undefined })
      .then(countries => res.status(200).json(countries))
      .catch(error => {
        console.error("GET ALL ERROR:", error);
        res.status(500).json({ message: "Error fetching countries." });
      });
  });
};
