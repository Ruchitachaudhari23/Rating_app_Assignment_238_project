'use strict';
const {Model} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      User.hasMany(models.Rating, { foreignKey: "user_id" });//drag code

    }
  }
  User.init({
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    password_hash: DataTypes.STRING,
    address: DataTypes.STRING,
    role: DataTypes.ENUM('ADMIN', 'USER', 'STORE_OWNER')
  }, {
    sequelize,
    modelName: 'User',
  });
  return User;
};