const Cart = require("../models/cartModel");
const Product = require("../models/productModel");
const Settings = require("../models/settingsModel");

async function formatCart(cart, userId) {
  const storeSettings = (await Settings.findOne()) || { taxRate: 14, shippingPrice: 50 };
  const taxRate = Number(storeSettings.taxRate);
  const shippingPrice = Number(storeSettings.shippingPrice);

  if (!cart) {
    return {
      user: userId,
      items: [],
      subtotal: 0,
      taxRate,
      taxPrice: 0,
      shippingPrice: 0,
      totalPrice: 0
    };
  }

  let subtotal = 0;
  cart.items.forEach(item => {
    if (item.product && item.product.price) {
      subtotal += item.product.price * item.quantity;
    }
  });

  subtotal = Number(subtotal.toFixed(2));
  const taxPrice = subtotal > 0 ? Number((subtotal * (taxRate / 100)).toFixed(2)) : 0;
  const activeShipping = subtotal > 0 ? shippingPrice : 0;
  const totalPrice = Number((subtotal + taxPrice + activeShipping).toFixed(2));

  return {
    ...cart.toObject(),
    subtotal,
    taxRate,
    taxPrice,
    shippingPrice: activeShipping,
    totalPrice
  };
}

// 1. Show Logged-in User's Cart
async function showMyCart(req, res) {
  try {
    let cart = await Cart.findOne({ user: req.user.id }).populate(
      "items.product",
      "name price image stockQuntity brand"
    );

    res.json(await formatCart(cart, req.user.id));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// 2. Add / Item in Cart
async function addProductToCart(req, res) {
  try {
    const { productId, quantity = 1 } = req.body;

    if (!productId) {
      return res.status(400).json({ message: "Product ID is required" });
    }

    // Verify if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Find user's cart
    let cart = await Cart.findOne({ user: req.user.id });

    // If no cart exists, create a new one
    if (!cart) {
      cart = new Cart({
        user: req.user.id,
        items: [{ product: productId, quantity }]
      });
    } else {
      // Check if product is already in the cart
      const itemIndex = cart.items.findIndex(
        (item) => item.product.toString() === productId
      );

      if (itemIndex > -1) {
        // Product exists in cart, update the quantity
        cart.items[itemIndex].quantity += Number(quantity);
      } else {
        // Product is not in cart, add new item
        cart.items.push({ product: productId, quantity });
      }
    }

    await cart.save();

    // Return the updated cart populated with product details
    const updatedCart = await Cart.findOne({ user: req.user.id }).populate(
      "items.product",
      "name price image stockQuntity brand"
    );

    res.json(await formatCart(updatedCart, req.user.id));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// 3. Remove Item from Cart
async function removeProductFromCart(req, res) {
  try {
    const { productId } = req.params;

    if (!productId) {
      return res.status(400).json({ message: "Product ID is required" });
    }

    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    // Filter out the item to be removed
    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId
    );

    await cart.save();

    // Return the updated cart populated with product details
    const updatedCart = await Cart.findOne({ user: req.user.id }).populate(
      "items.product",
      "name price image stockQuntity brand"
    );

    res.json(await formatCart(updatedCart, req.user.id));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// 4. Show Cart By User ID (Admin Only)
async function showCartByUserId(req, res) {
  try {
    const { userId } = req.params;
    let cart = await Cart.findOne({ user: userId }).populate(
      "items.product",
      "name price image stockQuntity brand"
    );

    res.json(await formatCart(cart, userId));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// 5. Clear Cart
async function clearMyCart(req, res) {
  try {
    const cart = await Cart.findOne({ user: req.user.id });
    if (cart) {
      cart.items = [];
      await cart.save();
    }
    const storeSettings = (await Settings.findOne()) || { taxRate: 14, shippingPrice: 50 };
    res.json({
      message: "Cart cleared successfully",
      items: [],
      subtotal: 0,
      taxRate: Number(storeSettings.taxRate),
      taxPrice: 0,
      shippingPrice: 0,
      totalPrice: 0
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// 6. Increment Cart Item Quantity by 1
async function incrementCartItem(req, res) {
  try {
    const { productId } = req.params;
    if (!productId) {
      return res.status(400).json({ message: "Product ID is required" });
    }

    let cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.product.toString() === productId
    );

    if (itemIndex === -1) {
      return res.status(404).json({ message: "Product not found in cart" });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.stockQuntity < cart.items[itemIndex].quantity + 1) {
      return res.status(400).json({
        message: `Insufficient stock. Only ${product.stockQuntity} available.`
      });
    }

    cart.items[itemIndex].quantity += 1;
    await cart.save();

    const updatedCart = await Cart.findOne({ user: req.user.id }).populate(
      "items.product",
      "name price image stockQuntity brand"
    );

    res.json(await formatCart(updatedCart, req.user.id));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// 7. Decrement Cart Item Quantity by 1
async function decrementCartItem(req, res) {
  try {
    const { productId } = req.params;
    if (!productId) {
      return res.status(400).json({ message: "Product ID is required" });
    }

    let cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.product.toString() === productId
    );

    if (itemIndex === -1) {
      return res.status(404).json({ message: "Product not found in cart" });
    }

    if (cart.items[itemIndex].quantity <= 1) {
      // Remove item if quantity becomes 0 or less
      cart.items.splice(itemIndex, 1);
    } else {
      cart.items[itemIndex].quantity -= 1;
    }

    await cart.save();

    const updatedCart = await Cart.findOne({ user: req.user.id }).populate(
      "items.product",
      "name price image stockQuntity brand"
    );

    res.json(await formatCart(updatedCart, req.user.id));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = {
  showMyCart,
  addProductToCart,
  removeProductFromCart,
  showCartByUserId,
  clearMyCart,
  incrementCartItem,
  decrementCartItem
};
