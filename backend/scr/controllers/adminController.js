const User = require("../models/userModel");
const Category = require("../models/categoryModel");
const Product = require("../models/productModel");
const Order = require("../models/orderModel");
const Review = require("../models/reviewModel");
const Settings = require("../models/settingsModel");

// Block a user by ID
async function blockUser(req, res) {
  try {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role === "admin") {
      return res.status(400).json({ message: "Cannot block an administrator" });
    }

    user.isBlocked = true;
    await user.save();

    res.json({
      message: "User blocked successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        isBlocked: user.isBlocked
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// Unblock a user by ID
async function unblockUser(req, res) {
  try {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.isBlocked = false;
    await user.save();

    res.json({
      message: "User unblocked successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        isBlocked: user.isBlocked
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// Upgrade a user to admin by ID
async function upgradeToAdmin(req, res) {
  try {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role === "admin") {
      return res.status(400).json({ message: "User is already an administrator" });
    }

    user.role = "admin";
    await user.save();

    res.json({
      message: "User upgraded to administrator successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// Get admin dashboard statistics
async function statistics(req, res) {
  try {
    const numberOfUsers = await User.countDocuments();
    const numberOfCategories = await Category.countDocuments();
    const numberOfProducts = await Product.countDocuments();
    const numberOfOrders = await Order.countDocuments();
    const numberOfReviews = await Review.countDocuments();

    // Sum totalPrice of delivered orders
    const revenueData = await Order.aggregate([
      { $match: { status: "Delivered" } },
      { $group: { _id: null, totalRevenue: { $sum: "$totalPrice" } } }
    ]);

    const totalRevenue = revenueData.length > 0 ? Number(revenueData[0].totalRevenue.toFixed(2)) : 0;

    res.json({
      numberOfUsers,
      numberOfCategories,
      numberOfProducts,
      numberOfOrders,
      numberOfReviews,
      totalRevenue
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// Downgrade an admin to customer by ID
async function downgradeToCustomer(req, res) {
  try {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role === "customer") {
      return res.status(400).json({ message: "User is already a customer" });
    }

    user.role = "customer";
    await user.save();

    res.json({
      message: "User downgraded to customer successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// Get top 5 best selling products
async function getBestSellers(req, res) {
  try {
    const bestSellers = await Order.aggregate([
      // 1. Exclude Cancelled orders
      {
        $match: {
          status: { $ne: "Cancelled" }
        }
      },
      // 2. Unwind orderItems array
      {
        $unwind: "$orderItems"
      },
      // 3. Group by product and sum quantities
      {
        $group: {
          _id: "$orderItems.product",
          totalSold: { $sum: "$orderItems.quantity" }
        }
      },
      // 4. Sort descending by sales
      {
        $sort: {
          totalSold: -1
        }
      },
      // 5. Limit to top 5
      {
        $limit: 5
      },
      // 6. Join with products collection
      {
        $lookup: {
          from: "products",
          localField: "_id",
          foreignField: "_id",
          as: "productInfo"
        }
      },
      // 7. Flatten productInfo array
      {
        $unwind: "$productInfo"
      },
      // 8. Output shape
      {
        $project: {
          _id: "$_id",
          totalSold: 1,
          name: "$productInfo.name",
          price: "$productInfo.price",
          image: "$productInfo.image",
          description: "$productInfo.description",
          stockQuntity: "$productInfo.stockQuntity",
          category: "$productInfo.category",
          brand: "$productInfo.brand"
        }
      }
    ]);

    res.json(bestSellers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// Get all users (Admin Only)
async function getAllUsers(req, res) {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// Get tax and shipping settings
async function getSettings(req, res) {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({ taxRate: 14, shippingPrice: 50 });
    }
    res.json(settings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// Update tax rate (%) and shipping price (EGP)
async function updateSettings(req, res) {
  try {
    const { taxRate, shippingPrice } = req.body;

    if (taxRate === undefined || isNaN(taxRate) || Number(taxRate) < 0) {
      return res.status(400).json({ message: "Tax rate must be a valid non-negative number (%)" });
    }

    if (shippingPrice === undefined || isNaN(shippingPrice) || Number(shippingPrice) < 0) {
      return res.status(400).json({ message: "Shipping price must be a valid non-negative number (EGP)" });
    }

    let settings = await Settings.findOne();
    if (!settings) {
      settings = new Settings({
        taxRate: Number(taxRate),
        shippingPrice: Number(shippingPrice)
      });
    } else {
      settings.taxRate = Number(taxRate);
      settings.shippingPrice = Number(shippingPrice);
    }

    await settings.save();

    res.json({
      message: "Tax rate and shipping price updated successfully",
      settings: {
        taxRate: settings.taxRate,
        shippingPrice: settings.shippingPrice
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = {
  blockUser,
  unblockUser,
  upgradeToAdmin,
  downgradeToCustomer,
  statistics,
  getBestSellers,
  getAllUsers,
  getSettings,
  updateSettings
};
