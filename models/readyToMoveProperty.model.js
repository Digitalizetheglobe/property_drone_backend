export default (sequelize, DataTypes) => {
    const ReadyToMoveProperty = sequelize.define("ReadyToMoveProperty", {
        listingId: {
            type: DataTypes.STRING,
            allowNull: true
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false
        },
        slug: {
            type: DataTypes.STRING,
            allowNull: true,
            unique: true
        },
        projectName: {
            type: DataTypes.STRING,
            allowNull: true
        },
        propertyCategory: {
            type: DataTypes.STRING, // Residential | Commercial
            allowNull: false,
            defaultValue: "Residential"
        },
        propertyType: {
            type: DataTypes.STRING, // Flat, Apartment, Row House, Villa, Office, Shop, Plot, etc.
            allowNull: false,
            defaultValue: "Flat"
        },
        configuration: {
            type: DataTypes.STRING, // 1 RK, 1 BHK, 2 BHK, 3 BHK, 4 BHK, 4+ BHK, N/A
            allowNull: true
        },
        location: {
            type: DataTypes.STRING,
            allowNull: true
        },
        city: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue: "Pune"
        },
        price: {
            type: DataTypes.FLOAT,
            allowNull: true
        },
        priceDisplay: {
            type: DataTypes.STRING,
            allowNull: true
        },
        priceOnRequest: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false
        },
        carpetArea: {
            type: DataTypes.FLOAT,
            allowNull: true
        },
        builtUpArea: {
            type: DataTypes.FLOAT,
            allowNull: true
        },
        floor: {
            type: DataTypes.STRING,
            allowNull: true
        },
        totalFloors: {
            type: DataTypes.STRING,
            allowNull: true
        },
        propertyStatus: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue: "Ready to Move"
        },
        isPublished: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true
        },
        possession: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue: "Ready to Move In"
        },
        facing: {
            type: DataTypes.STRING,
            allowNull: true
        },
        parking: {
            type: DataTypes.STRING,
            allowNull: true
        },
        reraNumber: {
            type: DataTypes.STRING,
            allowNull: true
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        amenities: {
            type: DataTypes.JSON,
            allowNull: true
        },
        nearbyFacilities: {
            type: DataTypes.JSON,
            allowNull: true
        },
        images: {
            type: DataTypes.JSON,
            allowNull: true
        },
        googleMapUrl: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        videoUrl: {
            type: DataTypes.STRING,
            allowNull: true
        },
        contactName: {
            type: DataTypes.STRING,
            allowNull: true
        },
        contactMobile: {
            type: DataTypes.STRING,
            allowNull: true
        }
    });

    return ReadyToMoveProperty;
};
