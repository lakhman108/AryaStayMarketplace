const { Model } = require("sequelize");
const { checkFileExistsInS3 } = require('../../helpers/s3.helper');
const { S3_RESOURCES, getPropertyPhotoFolder } = require('../../utils/resources');
      
module.exports = (sequelize, DataTypes) => {
  class PropertyPhoto extends Model {
    static associate(models) {
      // PropertyPhoto belongs to Property
      PropertyPhoto.belongsTo(models.Property, {
        foreignKey: 'pro_pho_pro_id',
        as: 'property'
      });
    }

    /**
     * Get S3 image URL for this photo
     * @returns {Promise<string>} Image URL or empty string if not exists
     */
    async getImageUrl() {
    
      try {
        const url = await checkFileExistsInS3(
          S3_RESOURCES.PROPERTIES,
          getPropertyPhotoFolder(this.pro_pho_pro_id),
          this.pro_pho_name,
          { expirationTimeInDays: 365 }
        );
        return url || '';
      } catch (error) {
        console.error('Error getting image URL:', error);
        return '';
      }
    }
  }

  PropertyPhoto.init(
    {
      pro_pho_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      pro_pho_pro_id: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      pro_pho_name: {
        type: DataTypes.STRING(255),
        allowNull: false,
        comment: 'File name or URL'
      },
      pro_pho_caption: {
        type: DataTypes.STRING(500),
        allowNull: true
      },
      pro_pho_is_cover: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
      },
      pro_pho_sort_order: {
        type: DataTypes.INTEGER,
        defaultValue: 0
      },
      // Virtual field for image URL
      image_url: {
        type: DataTypes.VIRTUAL,
        get() {
          // This will be set by the resolver
          return this.getDataValue('image_url') || '';
        },
        set(value) {
          this.setDataValue('image_url', value);
        }
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
      }
    },
    {
      sequelize,
      modelName: "PropertyPhoto",
      tableName: 'property_photos',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  );

  return PropertyPhoto;
};
