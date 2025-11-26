const auth = require('../auth/auth');
const { Country } = require('../db/sequelize');

module.exports = (app) => {
  app.get('/api/countries/stats', auth, (req, res) => {
    let total, mostPopulated, leastPopulated, totalPopulation, byContinent = {};

    Country.count()
      .then(count => {
        total = count;
        return Country.findOne({ order: [['population', 'DESC']] });
      })
      .then(most => {
        mostPopulated = most;
        return Country.findOne({ order: [['population', 'ASC']] });
      })
      .then(least => {
        leastPopulated = least;
        return Country.findAll();
      })
      .then(allCountries => {
        totalPopulation = allCountries.reduce((sum, c) => sum + c.population, 0);
        return Country.findAll({
          attributes: ['continent', [Country.sequelize.fn('COUNT', Country.sequelize.col('continent')), 'count']],
          group: ['continent']
        });
      })
      .then(continentsRaw => {
        continentsRaw.forEach(row => { byContinent[row.continent] = parseInt(row.dataValues.count); });
        res.status(200).json({ total, totalPopulation, mostPopulated, leastPopulated, byContinent });
      })
      .catch(error => {
        console.error("STATS ERROR:", error);
        res.status(500).json({ message: "Error generating statistics." });
      });
  });
};
