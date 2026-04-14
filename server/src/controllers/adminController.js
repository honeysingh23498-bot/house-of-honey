import Order from '../models/Order.js';
import Product from '../models/Product.js';
import User from '../models/User.js';

export async function getAdminStats(req, res) {
  const [productCount, orderCount, customerCount, orders] = await Promise.all([
    Product.countDocuments(),
    Order.countDocuments(),
    User.countDocuments({ role: 'customer' }),
    Order.find({}, 'totalAmount'),
  ]);

  const revenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);

  return res.json({
    productCount,
    orderCount,
    customerCount,
    revenue,
  });
}
