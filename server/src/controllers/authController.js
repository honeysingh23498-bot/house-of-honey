import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { generateToken } from '../utils/generateToken.js';
import { validateAuthPayload } from '../utils/validators.js';

export async function registerUser(req, res) {
  const validationError = validateAuthPayload(req.body, true);
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  const { name, email, password } = req.body;
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return res.status(409).json({ message: 'User already exists with this email.' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashedPassword });

  return res.status(201).json({
    token: generateToken({ id: user._id, role: user.role }),
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
}

export async function loginUser(req, res) {
  const validationError = validateAuthPayload(req.body);
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (!user) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  const passwordMatched = await bcrypt.compare(password, user.password);
  if (!passwordMatched) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  return res.json({
    token: generateToken({ id: user._id, role: user.role }),
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
}
