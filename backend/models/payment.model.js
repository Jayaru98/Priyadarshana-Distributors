import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Order",
    required: true,
  },
  type: {
    type: String,
    enum: ["cash", "credit", "cheque"],
    required: true,
  },
  billNumber: {
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  chequeDueDate: {
    type: Date,
    default: null,
  },
  creditReceiveDate: {
    type: Date,
    default: null,
  }
}, { timestamps: true });

export default mongoose.model("Payment", paymentSchema);
