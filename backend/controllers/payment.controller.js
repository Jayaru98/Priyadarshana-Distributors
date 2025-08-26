import Payment from '../models/payment.model.js';
import Invoice from '../models/invoice.model.js';

// Create a new payment
const createPayment = async (req, res) => {
  try {
    const { order, type, billNumber, amount, chequeDueDate, creditReceiveDate } = req.body;

    // Validate required fields
    if (!order || !type || !billNumber || !amount) {
      return res.status(400).json({ message: 'Order ID, type, bill number, and amount are required' });
    }

    // Check if order exists
    const orderExists = await Invoice.findById(order);
    if (!orderExists) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const payment = new Payment({
      order,
      type,
      billNumber,
      amount,
      chequeDueDate,
      creditReceiveDate
    });

    const savedPayment = await payment.save();
    res.status(201).json(savedPayment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all payments
const getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find().populate('order', 'invoiceNumber clientName totalAmount');
    res.status(200).json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get payment by ID
const getPaymentById = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id).populate('order');
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }
    res.status(200).json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get payments by invoice ID
const getPaymentsByInvoiceId = async (req, res) => {
  try {
    const payments = await Payment.find({ order: req.params.invoiceId });
    res.status(200).json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update payment
const updatePayment = async (req, res) => {
  try {
    const { type, billNumber, amount, chequeDueDate, creditReceiveDate } = req.body;
    
    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      { type, billNumber, amount, chequeDueDate, creditReceiveDate },
      { new: true, runValidators: true }
    );

    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    res.status(200).json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update payment status
const updatePaymentStatus = async (req, res) => {
  try {
    const { type } = req.body;
    
    if (!type) {
      return res.status(400).json({ message: 'Payment type is required' });
    }

    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      { type },
      { new: true, runValidators: true }
    );

    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    res.status(200).json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete payment
const deletePayment = async (req, res) => {
  try {
    const payment = await Payment.findByIdAndDelete(req.params.id);
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }
    res.status(200).json({ message: 'Payment deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get payment statistics
const getPaymentStats = async (req, res) => {
  try {
    const totalPayments = await Payment.countDocuments();
    const cashPayments = await Payment.countDocuments({ type: 'cash' });
    const creditPayments = await Payment.countDocuments({ type: 'credit' });
    const chequePayments = await Payment.countDocuments({ type: 'cheque' });
    
    const totalAmount = await Payment.aggregate([
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    res.status(200).json({
      totalPayments,
      cashPayments,
      creditPayments,
      chequePayments,
      totalAmount: totalAmount[0]?.total || 0
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export {
  createPayment,
  getAllPayments,
  getPaymentById,
  getPaymentsByInvoiceId,
  updatePayment,
  updatePaymentStatus,
  deletePayment,
  getPaymentStats
};