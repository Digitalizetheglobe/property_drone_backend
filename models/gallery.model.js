export default (sequelize, DataTypes) => {
    const Gallery = sequelize.define("Gallery", {
        title: {
            type: DataTypes.STRING,
            allowNull: true
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        section: {
            type: DataTypes.STRING, // e.g. "Homepage", "Projects", "Commercial"
            allowNull: true
        },
        images: {
            type: DataTypes.JSON, // array of { filename, path, originalName }
            allowNull: true
        }
    });

    return Gallery;
};
