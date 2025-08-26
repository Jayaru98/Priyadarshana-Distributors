import express from 'express';
import {
  createShop,
  getAllShops,
  getShopById,
  updateShop,
  deleteShop
} from '../controllers/shop.controller.js';

const router = express.Router();

// POST /api/shops - Create a new shop
router.post('/', createShop);

// GET /api/shops - Get all shops
router.get('/', getAllShops);

// GET /api/shops/:id - Get shop by ID
router.get('/:id', getShopById);

// PUT /api/shops/:id - Update shop
router.put('/:id', updateShop);

// DELETE /api/shops/:id - Delete shop
router.delete('/:id', deleteShop);

export default router;