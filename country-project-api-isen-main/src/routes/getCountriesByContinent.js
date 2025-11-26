const auth = require('../auth/auth');
const { Country } = require('../db/sequelize');

module.exports = (app) => {

  app.get('/api/countries/continents', auth, (req, res) => {
    const continents = ["Africa","Asia","Europe","North America","South America","Oceania"];
    let results = [];

    Promise.all(
      continents.map(continent => Country.count({ where: { continent } })
        .then(count => results.push({ name: continent, count }))
      )
    ).then(() => res.status(200).json({ data: results }))
     .catch(error => {
        console.error("CONTINENTS ERROR:", error);
        res.status(500).json({ message: "Error fetching continents." });
     });
  });

  app.get('/api/countries/by-continent/:continent', auth, (req, res) => {
    const continent = req.params.continent;

    Country.findAll({ where: { continent }, order: [['name', 'ASC']] })
      .then(countries => res.status(200).json({ data: countries }))
      .catch(error => {
        console.error("BY CONTINENT ERROR:", error);
        res.status(500).json({ message: "Error fetching countries by continent." });
      });
  });
};
