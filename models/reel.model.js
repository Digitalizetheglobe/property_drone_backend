import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Reel = sequelize.define('Reel', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true
    }
  },
  video: {
    type: DataTypes.JSON,
    allowNull: true // Changed to true since instagramLink might be provided instead
  },
  instagramLink: {
    type: DataTypes.STRING,
    allowNull: true
  },
  propertyName: {
    type: DataTypes.STRING,
    allowNull: true
  },
  location: {
    type: DataTypes.STRING,
    allowNull: true
  },
  builderName: {
    type: DataTypes.STRING,
    allowNull: true
  },
  price2bhk: {
    type: DataTypes.STRING,
    allowNull: true
  },
  price3bhk: {
    type: DataTypes.STRING,
    allowNull: true
  },
  likes: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  comments: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  views: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    field: 'is_active',
    allowNull: false,
    defaultValue: true
  }
}, {
  tableName: 'reels',
  timestamps: true,
  underscored: true
});

Reel.sync({ alter: true })
  .then(() => console.log('Reels table synced'))
  .catch(err => console.error('Error syncing reels table:', err));

export default Reel;
