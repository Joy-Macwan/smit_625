const mongoose = require("mongoose");

const billSchema = new mongoose.Schema({
  invoiceNumber: { type: String, required: true },
  billingDate: { type: String, required: true },
  customer: {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String },
  },
  items: [
    {
      name: String,
      price: Number,
      quantity: Number,
      tax: Number,
      discount: Number,
      total: Number,
    },
  ],
  subtotal: Number,
  totalTax: Number,
  totalDiscount: Number,
  grandTotal: Number,
  profit: Number,
}, { timestamps: true });
module.exports = mongoose.model("Bill", billSchema);
