const auth = require('../auth/auth');
const { Country } = require('../db/sequelize');

module.exports = (app) => {
  app.delete('/api/countries/:id', auth, (req, res) => {
    Country.destroy({ where: { id: req.params.id } })
      .then(deleted => {
        if (!deleted) return res.status(404).json({ message: "Country not found." });
        res.status(204).send();
      })
      .catch(error => {
        console.error("DELETE ERROR:", error);
        res.status(500).json({ message: "Error deleting country." });
      });
  });
};
