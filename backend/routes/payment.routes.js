import express from 'express';
import {
  createPayment,
  getAllPayments,
  getPaymentById,
  getPaymentsByInvoiceId,
  updatePayment,
  updatePaymentStatus,
  deletePayment,
  getPaymentStats
} from '../controllers/payment.controller.js';

const router = express.Router();

// Create a new payment
router.post('/', createPayment);

// Get all payments
router.get('/', getAllPayments);

// Get payment statistics
router.get('/stats', getPaymentStats);

// Get payment by ID
router.get('/:id', getPaymentById);

// Get payments by invoice ID
router.get('/invoice/:invoiceId', getPaymentsByInvoiceId);

// Update payment
router.put('/:id', updatePayment);

// Update payment status only
router.patch('/:id/status', updatePaymentStatus);

// Delete payment
router.delete('/:id', deletePayment);

export default router;
