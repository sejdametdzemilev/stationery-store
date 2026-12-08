module.exports = (sequelize, Sequelize) => {
  const OrderItem = sequelize.define(
    "order_item",
    {
      quantity: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 1
      },
      unit_price: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      }
    },
    {
      indexes: [
        {
          unique: true,
          fields: ["order_id", "product_id"]
        }
      ]
    }
  );

  return OrderItem;
};
