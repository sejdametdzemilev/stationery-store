module.exports = (sequelize, Sequelize) => {
  const Supplier = sequelize.define("supplier", {
    name: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    },
    country: {
      type: Sequelize.STRING
    },
    contact_email: {
      type: Sequelize.STRING
    },
    phone: {
      type: Sequelize.STRING
    }
  });

  return Supplier;
};
