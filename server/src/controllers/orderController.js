import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { validateOrderPayload } from '../utils/validators.js';

export async function createOrder(req, res) {
  const validationError = validateOrderPayload(req.body);
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  const { items, shippingAddress } = req.body;
  const mappedItems = [];
  let totalAmount = 0;

  for (const item of items) {
    const product = await Product.findById(item.productId);

    if (!product) {
      return res.status(404).json({ message: `Product not found for id ${item.productId}` });
    }

    if (product.stock < item.quantity) {
      return res.status(400).json({ message: `${product.name} has insufficient stock.` });
    }

    product.stock -= item.quantity;
    await product.save();

    mappedItems.push({
      product: product._id,
      quantity: item.quantity,
      price: product.price,
    });
    totalAmount += product.price * item.quantity;
  }

  const order = await Order.create({
    user: req.user._id,
    items: mappedItems,
    totalAmount,
    shippingAddress,
  });

  return res.status(201).json({ order });
}

export async function getMyOrders(req, res) {
  const orders = await Order.find({ user: req.user._id }).populate('items.product').sort({ createdAt: -1 });
  return res.json({ orders });
}

export async function getAllOrders(req, res) {
  const orders = await Order.find().populate('user', 'name email').populate('items.product', 'name').sort({ createdAt: -1 });
  return res.json({ orders });
}

export async function updateOrderStatus(req, res) {
  const allowedStatuses = ['pending', 'processing', 'shipped', 'delivered'];
  const { status } = req.body;

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({ message: 'Invalid order status.' });
  }

  const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });

  if (!order) {
    return res.status(404).json({ message: 'Order not found.' });
  }

  return res.json({ order });
}
