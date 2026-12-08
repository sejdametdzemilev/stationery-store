module.exports = (sequelize, Sequelize) => {
  const Category = sequelize.define("category", {
    name: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    },
    description: {
      type: Sequelize.TEXT
    },
    parent_category_id: {
      type: Sequelize.INTEGER,
      allowNull: true
    }
  });

  return Category;
};
