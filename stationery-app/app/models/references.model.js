/**
 * Defines all Sequelize associations (foreign keys) for the stationery store database.
 */
module.exports = (db) => {
  // Categories self-referential hierarchy (parent category -> subcategories)
  db.categories.belongsTo(db.categories, {
    foreignKey: "parent_category_id",
    as: "parentCategory"
  });
  db.categories.hasMany(db.categories, {
    foreignKey: "parent_category_id",
    as: "subcategories"
  });

  // Category -> Products (one-to-many)
  db.categories.hasMany(db.products, {
    foreignKey: "category_id",
    as: "products"
  });
  db.products.belongsTo(db.categories, {
    foreignKey: "category_id",
    as: "category"
  });

  // Supplier -> Products (one-to-many)
  db.suppliers.hasMany(db.products, {
    foreignKey: "supplier_id",
    as: "products"
  });
  db.products.belongsTo(db.suppliers, {
    foreignKey: "supplier_id",
    as: "supplier"
  });

  // Customer -> Orders (one-to-many)
  db.customers.hasMany(db.orders, {
    foreignKey: "customer_id",
    as: "orders"
  });
  db.orders.belongsTo(db.customers, {
    foreignKey: "customer_id",
    as: "customer"
  });

  // Order -> OrderItems (one-to-many)
  db.orders.hasMany(db.orderItems, {
    foreignKey: "order_id",
    as: "items"
  });
  db.orderItems.belongsTo(db.orders, {
    foreignKey: "order_id",
    as: "order"
  });

  // Product -> OrderItems (one-to-many)
  db.products.hasMany(db.orderItems, {
    foreignKey: "product_id",
    as: "orderItems"
  });
  db.orderItems.belongsTo(db.products, {
    foreignKey: "product_id",
    as: "product"
  });

  // Customer & Product -> Reviews (one-to-many)
  db.customers.hasMany(db.reviews, {
    foreignKey: "customer_id",
    as: "reviews"
  });
  db.reviews.belongsTo(db.customers, {
    foreignKey: "customer_id",
    as: "customer"
  });

  db.products.hasMany(db.reviews, {
    foreignKey: "product_id",
    as: "reviews"
  });
  db.reviews.belongsTo(db.products, {
    foreignKey: "product_id",
    as: "product"
  });
};
