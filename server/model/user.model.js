import { DataTypes } from 'sequelize';
import { sequelize } from '../db.js';

export const User = sequelize.define('Users', {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
  },

  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },

} , {
    tableName: 'user',
    freezeTableName: true,
  });