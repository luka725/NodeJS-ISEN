const auth = require('../auth/auth');
const { Country } = require('../db/sequelize');

module.exports = (app) => {
  app.put('/api/countries/:id', auth, (req, res) => {
    const id = req.params.id;

    // First: check if the country exists
    Country.findByPk(id)
      .then(country => {
        if (!country) {
          return res.status(404).json({ message: "Country not found." });
        }

        // Update the found record
        return country.update(req.body).then(updatedCountry => {
          res.status(200).json({
            message: "Country updated successfully!",
            data: updatedCountry
          });
        });
      })
      .catch(error => {
        console.error("UPDATE ERROR:", error);
        res.status(500).json({ message: "Error updating country." });
      });
  });
};
