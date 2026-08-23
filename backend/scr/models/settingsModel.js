const mongoose = require("mongoose");

const settingsSchema = new mongoose.Schema(
  {
    taxRate: {
      type: Number,
      required: true,
      default: 14 // Tax in percentage %
    },
    shippingPrice: {
      type: Number,
      required: true,
      default: 50 // Shipping in EGP
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("settings", settingsSchema);
