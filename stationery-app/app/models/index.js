const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  port: dbConfig.port,
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.categories = require("./category.model.js")(sequelize, Sequelize);
db.suppliers = require("./supplier.model.js")(sequelize, Sequelize);
db.products = require("./product.model.js")(sequelize, Sequelize);
db.customers = require("./customer.model.js")(sequelize, Sequelize);
db.orders = require("./order.model.js")(sequelize, Sequelize);
db.orderItems = require("./orderItem.model.js")(sequelize, Sequelize);
db.reviews = require("./review.model.js")(sequelize, Sequelize);

// Self-referential hierarchy for categories (e.g. Письменные принадлежности -> Ручки)
db.categories.belongsTo(db.categories, {
  foreignKey: "parent_category_id",
  as: "parentCategory"
});
db.categories.hasMany(db.categories, {
  foreignKey: "parent_category_id",
  as: "subcategories"
});

// Category -> Products
db.categories.hasMany(db.products, { foreignKey: "category_id", as: "products" });
db.products.belongsTo(db.categories, { foreignKey: "category_id", as: "category" });

// Supplier -> Products
db.suppliers.hasMany(db.products, { foreignKey: "supplier_id", as: "products" });
db.products.belongsTo(db.suppliers, { foreignKey: "supplier_id", as: "supplier" });

// Customer -> Orders
db.customers.hasMany(db.orders, { foreignKey: "customer_id", as: "orders" });
db.orders.belongsTo(db.customers, { foreignKey: "customer_id", as: "customer" });

// Order -> OrderItems
db.orders.hasMany(db.orderItems, { foreignKey: "order_id", as: "items" });
db.orderItems.belongsTo(db.orders, { foreignKey: "order_id", as: "order" });

// Product -> OrderItems
db.products.hasMany(db.orderItems, { foreignKey: "product_id", as: "orderItems" });
db.orderItems.belongsTo(db.products, { foreignKey: "product_id", as: "product" });

// Customer & Product -> Reviews
db.customers.hasMany(db.reviews, { foreignKey: "customer_id", as: "reviews" });
db.reviews.belongsTo(db.customers, { foreignKey: "customer_id", as: "customer" });

db.products.hasMany(db.reviews, { foreignKey: "product_id", as: "reviews" });
db.reviews.belongsTo(db.products, { foreignKey: "product_id", as: "product" });

module.exports = db;
