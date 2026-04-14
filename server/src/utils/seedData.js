import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { connectDatabase } from '../config/db.js';
import Product from '../models/Product.js';
import User from '../models/User.js';

dotenv.config();

const sampleProducts = [
  {
    name: 'Honey Muse Dress',
    description: 'Soft silhouette with a premium drape for elevated everyday wear.',
    category: 'Women',
    price: 1899,
    stock: 14,
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Classic Oversized Tee',
    description: 'Relaxed cotton fit for easy street styling and everyday comfort.',
    category: 'Men',
    price: 999,
    stock: 30,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Studio Linen Set',
    description: 'Minimal co-ord set tailored for all-day comfort and modern polish.',
    category: 'Women',
    price: 2499,
    stock: 10,
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Signature Leather Belt',
    description: 'Structured accessory that sharpens both casual and formal looks.',
    category: 'Accessories',
    price: 799,
    stock: 22,
    image: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Velvet Dawn Shirt',
    description: 'Relaxed statement shirt with fluid drape and polished evening energy.',
    category: 'Men',
    price: 1599,
    stock: 16,
    image: 'https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Honey Glow Co-ord',
    description: 'Soft matching set designed for brunch looks, travel, and easy day styling.',
    category: 'Women',
    price: 2799,
    stock: 9,
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Weekend Layer Jacket',
    description: 'Lightweight layering jacket with clean structure and comfortable movement.',
    category: 'Men',
    price: 2299,
    stock: 12,
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Minimal Carry Tote',
    description: 'Utility tote that blends storage, simple styling, and everyday durability.',
    category: 'Accessories',
    price: 1199,
    stock: 18,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Moonline Satin Dress',
    description: 'Evening-ready satin silhouette with smooth structure and a polished finish.',
    category: 'Women',
    price: 3199,
    stock: 8,
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Edge Street Sneakers',
    description: 'Chunky sneaker profile designed to add a sharper fashion-forward base to any fit.',
    category: 'Accessories',
    price: 2199,
    stock: 20,
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80',
  }
];

async function seedData() {
  await connectDatabase();
  await Product.deleteMany();

  const adminPassword = await bcrypt.hash('Admin123', 10);

  await User.findOneAndUpdate(
    { email: 'admin@houseofhoney.com' },
    {
      name: 'Admin User',
      email: 'admin@houseofhoney.com',
      password: adminPassword,
      role: 'admin',
    },
    { upsert: true, new: true }
  );

  await Product.insertMany(sampleProducts);

  console.log('Seed data inserted successfully');
  process.exit(0);
}

seedData().catch((error) => {
  console.error(error);
  process.exit(1);
});
