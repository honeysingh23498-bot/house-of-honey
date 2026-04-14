import Product from '../models/Product.js';
import { validateProductPayload } from '../utils/validators.js';

export async function getProducts(req, res) {
  const products = await Product.find().sort({ createdAt: -1 });
  return res.json({ products });
}

export async function getProductById(req, res) {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: 'Product not found.' });
  }

  return res.json({ product });
}

export async function createProduct(req, res) {
  const validationError = validateProductPayload(req.body);
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  const product = await Product.create(req.body);
  return res.status(201).json({ product });
}

export async function updateProduct(req, res) {
  const validationError = validateProductPayload(req.body);
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!product) {
    return res.status(404).json({ message: 'Product not found.' });
  }

  return res.json({ product });
}

export async function deleteProduct(req, res) {
  const product = await Product.findByIdAndDelete(req.params.id);

  if (!product) {
    return res.status(404).json({ message: 'Product not found.' });
  }

  return res.json({ message: 'Product deleted successfully.' });
}
