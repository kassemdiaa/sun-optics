const Order = require("../models/orderModel");
const Product = require("../models/productModel");
const User = require("../models/userModel");
const Cart = require("../models/cartModel");
const Settings = require("../models/settingsModel");

// 1. Create New Order
async function placeOrder(req, res) {
  try {
    const {
      shippingAddress,
      phoneNumber,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice
    } = req.body || {};

    // Fetch user's cart and populate product details
    const cart = await Cart.findOne({ user: req.user.id }).populate("items.product");
    if (!cart || !cart.items || cart.items.length === 0) {
      return res.status(400).json({ message: "No items in cart" });
    }

    // Verify stock and construct order items
    const orderItems = [];
    for (const item of cart.items) {
      if (!item.product) {
        return res.status(404).json({ message: "Product in cart not found" });
      }

      if (item.product.stockQuntity < item.quantity) {
        return res.status(400).json({
          message: `Insufficient stock for product: ${item.product.name}. Available: ${item.product.stockQuntity}`
        });
      }

      orderItems.push({
        product: item.product._id,
        name: item.product.name,
        quantity: item.quantity,
        price: item.product.price
      });
    }

    // Resolve address and phone number: check req.body, otherwise fallback to database
    let resolvedAddress = shippingAddress;
    let resolvedPhoneNumber = phoneNumber;

    if (
      !resolvedAddress ||
      !resolvedAddress.street ||
      !resolvedAddress.city ||
      !resolvedAddress.state ||
      !resolvedAddress.postalCode ||
      !resolvedAddress.country ||
      !resolvedPhoneNumber
    ) {
      const userDetail = await User.findById(req.user.id);
      if (!userDetail) {
        return res.status(404).json({ message: "User not found" });
      }

      if (
        !resolvedAddress ||
        !resolvedAddress.street ||
        !resolvedAddress.city ||
        !resolvedAddress.state ||
        !resolvedAddress.postalCode ||
        !resolvedAddress.country
      ) {
        if (
          userDetail.address &&
          userDetail.address.street &&
          userDetail.address.city &&
          userDetail.address.state &&
          userDetail.address.postalCode &&
          userDetail.address.country
        ) {
          resolvedAddress = {
            street: userDetail.address.street,
            city: userDetail.address.city,
            state: userDetail.address.state,
            postalCode: userDetail.address.postalCode,
            country: userDetail.address.country
          };
        } else {
          return res.status(400).json({
            message: "Please provide a complete shipping address or set it in your profile."
          });
        }
      }

      if (!resolvedPhoneNumber) {
        if (userDetail.phoneNumber) {
          resolvedPhoneNumber = userDetail.phoneNumber;
        } else {
          return res.status(400).json({
            message: "Please provide a phone number or set it in your profile."
          });
        }
      }
    }

    // Fetch store tax and shipping settings
    const storeSettings = (await Settings.findOne()) || { taxRate: 14, shippingPrice: 50 };

    // Calculate prices if not supplied in request body
    const calculatedItemsPrice = orderItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const resolvedItemsPrice = itemsPrice !== undefined ? itemsPrice : Number(calculatedItemsPrice.toFixed(2));
    const resolvedTaxPrice = taxPrice !== undefined ? taxPrice : Number((resolvedItemsPrice * (storeSettings.taxRate / 100)).toFixed(2));
    const resolvedShippingPrice = shippingPrice !== undefined ? shippingPrice : Number(storeSettings.shippingPrice);
    const resolvedTotalPrice = totalPrice !== undefined ? totalPrice : Number((resolvedItemsPrice + resolvedTaxPrice + resolvedShippingPrice).toFixed(2));

    // Create the order in the database
    const order = new Order({
      user: req.user.id,
      orderItems,
      shippingAddress: resolvedAddress,
      phoneNumber: resolvedPhoneNumber,
      paymentMethod,
      itemsPrice: resolvedItemsPrice,
      taxPrice: resolvedTaxPrice,
      shippingPrice: resolvedShippingPrice,
      totalPrice: resolvedTotalPrice
    });

    const createdOrder = await order.save();

    // Deduct stock for each purchased product
    for (const item of orderItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stockQuntity: -item.quantity }
      });
    }

    // Clear user's cart after order is placed
    cart.items = [];
    await cart.save();

    res.status(201).json(createdOrder);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// 2. Get Order By ID
async function getOrderById(req, res) {
  try {
    const order = await Order.findById(req.params.id).populate("user", "name email");

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Restrict access: only the user who placed the order or an admin can view it
    if (order.user._id.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// 3. Get Logged In User's Orders
async function getMyOrders(req, res) {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// 4. Get All Orders (Admin Only)
async function getAllOrders(req, res) {
  try {
    const orders = await Order.find({})
      .populate("user", "id name email")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// 6. Update Order Status / Delivery (Admin Only)
async function updateOrderStatus(req, res) {
  try {
    const { status } = req.body; // e.g. "Processing", "Shipped", "Delivered", "Cancelled"
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (status) {
      const previousStatus = order.status;
      order.status = status;
      
      if (status === "Delivered") {
        order.isDelivered = true;
        order.deliveredAt = Date.now();
      }
      
      // If order is cancelled, return the inventory stock
      if (status === "Cancelled" && previousStatus !== "Cancelled") {
        order.cancelledBy = "Admin";
        order.cancelledAt = Date.now();
        for (const item of order.orderItems) {
          await Product.findByIdAndUpdate(item.product, {
            $inc: { stockQuntity: item.quantity }
          });
        }
      }
    }

    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// 7. Delete Order (Admin Only)
async function deleteOrder(req, res) {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.json({ message: "Order deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// 8. Cancel Order (User/Customer)
async function cancelOrder(req, res) {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Verify ownership
    if (order.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }

    // Check status: customer can cancel order before it is delivered
    if (order.status === "Delivered") {
      return res.status(400).json({
        message: "Order cannot be cancelled because it has already been delivered."
      });
    }
    if (order.status === "Cancelled") {
      return res.status(400).json({
        message: "Order has already been cancelled."
      });
    }

    // Check cancellation limit for the current calendar month
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);

    const cancelCount = await Order.countDocuments({
      user: req.user.id,
      status: "Cancelled",
      cancelledBy: "User",
      cancelledAt: {
        $gte: startOfMonth,
        $lte: endOfMonth
      }
    });

    if (cancelCount >= 5) {
      return res.status(400).json({
        message: "You have reached your limit of 5 order cancellations for this month."
      });
    }

    // Update status and return stock
    order.status = "Cancelled";
    order.cancelledBy = "User";
    order.cancelledAt = Date.now();

    for (const item of order.orderItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stockQuntity: item.quantity }
      });
    }

    const updatedOrder = await order.save();
    res.json({
      message: "Order cancelled successfully",
      order: updatedOrder
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = {
  placeOrder,
  getOrderById,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  deleteOrder,
  cancelOrder
};