import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  invoiceNumber: {
    type: String,
    required: true,
    unique: true,
  },
  shop: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Shop",
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  orderDate: {
    type: Date,
    required: true,
    default: Date.now, // today's date
  },
 
}, { timestamps: true });

// Ensure one order per shop per day
orderSchema.index({ shop: 1, orderDate: 1 }, { unique: true });

export default mongoose.model("Order", orderSchema);