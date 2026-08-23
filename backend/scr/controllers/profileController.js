const User = require("../models/userModel");
const bcrypt = require("bcryptjs");

// 1. View Logged-in User's Profile
async function viewMyProfile(req, res) {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// 2. Update Logged-in User's Profile
async function updateProfile(req, res) {
  try {
    const { name, email, password, address, phoneNumber } = req.body;
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Update name
    if (name) {
      user.name = name;
    }

    // Update email
    if (email && email !== user.email) {
      // Check if email is already taken by someone else
      const emailExists = await User.findOne({ email });
      if (emailExists) {
        return res.status(400).json({ message: "Email is already taken" });
      }
      user.email = email;
    }

    // Update password
    if (password) {
      user.password = await bcrypt.hash(password, 10);
    }

    // Update default address
    if (address) {
      if (!user.address) {
        user.address = {};
      }
      if (address.street !== undefined) user.address.street = address.street;
      if (address.city !== undefined) user.address.city = address.city;
      if (address.state !== undefined) user.address.state = address.state;
      if (address.postalCode !== undefined) user.address.postalCode = address.postalCode;
      if (address.country !== undefined) user.address.country = address.country;
    }

    // Update default phone number
    if (phoneNumber !== undefined) {
      user.phoneNumber = phoneNumber;
    }

    const updatedUser = await user.save();
    
    // Return updated user without password
    const userResponse = updatedUser.toObject();
    delete userResponse.password;

    res.json(userResponse);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = {
  viewMyProfile,
  updateProfile
};
