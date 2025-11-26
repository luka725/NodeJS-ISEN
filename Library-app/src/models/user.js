module.exports = (sequelize, DataTypes) => {
    return sequelize.define('User', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            unique: {msg: `The user already exists`}
        },
        username: {
            type: DataTypes.STRING,
            alowNull: false
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false
        }
    })
}
