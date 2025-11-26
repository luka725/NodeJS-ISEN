const auth = require('../auth/auth');
const { Country } = require('../db/sequelize');

module.exports = (app) => {
  app.post('/api/countries', auth, (req, res) => {
    const { name, capital, population, flag, continent } = req.body;

    if (!name || !capital || !population || !flag || !continent) {
      return res.status(400).json({ message: "All fields are required." });
    }

    Country.create({ name, capital, population, flag, continent })
      .then(newCountry => {
        res.status(201).json({ message: "Country created successfully!", data: newCountry });
      })
      .catch(error => {
        console.error("CREATE ERROR:", error);
        res.status(500).json({ message: "Error creating country" });
      });
  });
};
