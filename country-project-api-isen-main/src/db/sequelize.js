const { Sequelize } = require('sequelize');
const CountryModel = require('../models/country');
const UserModel = require('../models/user');
const mockCountrys = require('./mock-country');
const bcrypt = require('bcrypt');

const sequelize = new Sequelize(
  'countries-project',
  'root',
  '',
  {
    host: 'localhost',
    dialect: 'mysql',
    logging: false
  }
);

const Country = CountryModel(sequelize);
const User = UserModel(sequelize);

const initDb = () => {
  sequelize.authenticate()
    .then(() => sequelize.sync({ force: true }))
    .then(() => Country.bulkCreate(mockCountrys))
    .then(() => bcrypt.hash('Lukas', 10))
    .then(hashedPassword => User.create({ username: 'Luka', password: hashedPassword }))
    .then(() => {
      console.log('Database synchronized and mock data inserted.');
    })
    .catch(error => {
      console.error('Database connection or seeding failed:', error);
    });
};

module.exports = { sequelize, Country, User, initDb };
