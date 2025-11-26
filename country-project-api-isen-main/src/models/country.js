const { DataTypes } = require('sequelize')

module.exports = (sequelize) =>
  sequelize.define('Country', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { 
      type: DataTypes.STRING(100), 
      allowNull: false, 
      unique: true,
      validate: { notEmpty: true, len: [2, 100] }
    },
    capital: { 
      type: DataTypes.STRING(100), 
      allowNull: false,
      validate: { notEmpty: true, len: [2, 100] }
    },
    population: { 
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { isInt: true, min: 1 }
    },
    flag: { 
      type: DataTypes.STRING,
      allowNull: false,
      validate: { isUrl: true }
    },
    continent: { 
      type: DataTypes.STRING(50),
      allowNull: false,
      validate: { notEmpty: true, len: [2, 50] }
    },
    created: { 
      type: DataTypes.DATE, 
      allowNull: false,
      defaultValue: DataTypes.NOW 
    }
  }, {
    tableName: 'countries',
    timestamps: false
  })
