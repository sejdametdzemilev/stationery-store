module.exports = (sequelize, Sequelize) => {
  const Order = sequelize.define("order", {
    status: {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: "new"
    },
    total_amount: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0
    },
    payment_method: {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: "card"
    },
    delivery_address: {
      type: Sequelize.STRING
    },
    order_date: {
      type: Sequelize.DATE,
      allowNull: false,
      defaultValue: Sequelize.NOW
    }
  });

  return Order;
};
