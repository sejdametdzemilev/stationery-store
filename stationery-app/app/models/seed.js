/**
 * Populates initial stationery store records if the database is empty.
 */
async function seedInitialData(db) {
  const existingCategories = await db.categories.count();
  if (existingCategories > 0) {
    return;
  }

  const writing = await db.categories.create({
    name: "Письменные принадлежности",
    description: "Ручки, карандаши, маркеры и стержни"
  });
  const paperGoods = await db.categories.create({
    name: "Бумага и тетради",
    description: "Офисная бумага, тетради, блокноты и стикеры"
  });

  const pens = await db.categories.create({
    name: "Гелевые и шариковые ручки",
    description: "Ручки для школы и офиса",
    parent_category_id: writing.id
  });
  const notebooks = await db.categories.create({
    name: "Тетради",
    description: "Тетради в клетку и линейку",
    parent_category_id: paperGoods.id
  });
  const officePaper = await db.categories.create({
    name: "Офисная бумага",
    description: "Бумага формата А4 и А3 для печати",
    parent_category_id: paperGoods.id
  });

  const erich = await db.suppliers.create({
    name: "ErichKrause",
    country: "Германия",
    contact_email: "supply@erichkrause.example",
    phone: "+7 (495) 100-20-30"
  });
  const svetoCopy = await db.suppliers.create({
    name: "SvetoCopy",
    country: "Россия",
    contact_email: "orders@svetocopy.example",
    phone: "+7 (812) 200-30-40"
  });

  const pen = await db.products.create({
    sku: "EK-PEN-001",
    name: "Ручка шариковая ErichKrause R-301 синяя 0.7 мм",
    brand: "ErichKrause",
    unit: "шт",
    description: "Классическая шариковая ручка с прозрачным корпусом",
    price: 45.00,
    stock_quantity: 250,
    is_available: true,
    category_id: pens.id,
    supplier_id: erich.id
  });
  const paper = await db.products.create({
    sku: "SC-A4-500",
    name: "Бумага офисная SvetoCopy Classic A4, 80 г/м², 500 листов",
    brand: "SvetoCopy",
    unit: "пачка",
    description: "Белая офисная бумага для лазерных и струйных принтеров",
    price: 420.00,
    stock_quantity: 80,
    is_available: true,
    category_id: officePaper.id,
    supplier_id: svetoCopy.id
  });
  const notebook = await db.products.create({
    sku: "EK-NB-048",
    name: "Тетрадь 48 листов в клетку А5",
    brand: "ErichKrause",
    unit: "шт",
    description: "Тетрадь на скобе с плотной обложкой",
    price: 65.00,
    stock_quantity: 140,
    is_available: true,
    category_id: notebooks.id,
    supplier_id: erich.id
  });

  const customer = await db.customers.create({
    full_name: "Иванова Анна Сергеевна",
    email: "anna.ivanova@example.com",
    phone: "+7 (900) 555-12-34",
    address: "г. Москва, ул. Примерная, д. 12, кв. 45"
  });

  const order = await db.orders.create({
    status: "paid",
    total_amount: 510.00,
    payment_method: "card",
    delivery_address: customer.address,
    customer_id: customer.id
  });

  await db.orderItems.bulkCreate([
    {
      order_id: order.id,
      product_id: pen.id,
      quantity: 2,
      unit_price: 45.00
    },
    {
      order_id: order.id,
      product_id: paper.id,
      quantity: 1,
      unit_price: 420.00
    }
  ]);

  await db.reviews.create({
    rating: 5,
    comment: "Отличная бумага и мягкое письмо у ручек, доставили вовремя.",
    customer_id: customer.id,
    product_id: notebook.id
  });

  console.log("Seeded initial stationery store data.");
}

module.exports = seedInitialData;
