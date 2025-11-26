const { DataTypes } = require('sequelize')

module.exports = (sequelize) =>
  sequelize.define('User', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    username: { 
      type: DataTypes.STRING(50), 
      allowNull: false, 
      unique: true,
      validate: { notEmpty: true, len: [3, 50] }
    },
    password: { 
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: true, len: [8, 255] }
    }
  }, {
    tableName: 'users',
    timestamps: false
  })
