const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../db/sequelize');
const privateKey = require('../auth/private_key');

module.exports = (app) => {
  app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: 'Missing credentials' });

    User.findOne({ where: { username } })
      .then(user => {
        if (!user) return res.status(401).json({ message: 'Invalid credentials' });
        return bcrypt.compare(password, user.password).then(valid => {
          if (!valid) return res.status(401).json({ message: 'Invalid credentials' });

          const token = jwt.sign({ userId: user.id }, privateKey, { expiresIn: '24h' });
          res.status(200).json({ message: "Login successful", token, user: { id: user.id, username: user.username } });
        });
      })
      .catch(error => {
        console.error("LOGIN ERROR:", error);
        res.status(500).json({ message: 'Internal server error' });
      });
  });
};
