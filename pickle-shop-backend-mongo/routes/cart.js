import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import User from '../models/User.js';

const router = Router();

router.get('/', auth, async (req, res) => {
  const user = await User.findById(req.userId).populate('cart.product');
  res.json(user.cart);
});

router.post('/', auth, async (req, res) => {
  const { productId, qty = 1 } = req.body;
  const user = await User.findById(req.userId);
  const idx = user.cart.findIndex(c => c.product.toString() === productId);
  if (idx >= 0) user.cart[idx].qty += qty; else user.cart.push({ product: productId, qty });
  await user.save();
  const populated = await user.populate('cart.product');
  res.status(201).json(populated.cart);
});

router.put('/:productId', auth, async (req, res) => {
  const { qty } = req.body;
  const user = await User.findById(req.userId);
  const item = user.cart.find(c => c.product.toString() === req.params.productId);
  if (!item) return res.status(404).json({ message: 'Not in cart' });
  item.qty = Math.max(1, Number(qty));
  await user.save();
  const populated = await user.populate('cart.product');
  res.json(populated.cart);
});

router.delete('/:productId', auth, async (req, res) => {
  const user = await User.findById(req.userId);
  user.cart = user.cart.filter(c => c.product.toString() !== req.params.productId);
  await user.save();
  const populated = await user.populate('cart.product');
  res.json(populated.cart);
});

export default router;
