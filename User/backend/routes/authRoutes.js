const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/Users");
const router = express.Router();
const { body, validationResult } = require("express-validator")
const jwt = require("jsonwebtoken");
const Users = require("../models/Users");
require('dotenv').config()


router.post("/register", async (req, res) => {
  
  const { username, email, phone, password } = req.body;

  try {
  
    let user = await User.findOne({ $or: [{ email }, { phone }, { username }] });
    if (user) return res.status(400).json({ message: "Username, email, or phone already exists" });

  
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);


    user = new User({
      username,
      email,
      phone,
      password: hashedPassword, 
    });
console.log(user)
    await user.save();
    res.status(201).json({ message: "User registered successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Invalid email"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  async (req, res) => {
  
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { email, password } = req.body;

    try {
    
      const user = await User.findOne({ email });
      if (!user) return res.status(400).json({ message: "Invalid credentials" });

      
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });

      res.json({ token, user: { id: user._id, username: user.username, email: user.email } });
    } catch (error) {
      console.error(error);
      res.status(500).send("Server error");
    }
  }
);


router.get("/profile", async (req, res) => {
  try {
    const token = req.header("x-auth-token");
    if (!token) return res.status(401).json({ message: "Access denied" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");
    res.json(user);
  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }
});

router.put("/update-profile", async (req, res) => {
  const token = req.header("x-auth-token");
  const { username, email, phone, password } = req.body;

  try {
    if (!token) return res.status(401).json({ message: "Access denied" });
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    let user = await User.findById(decoded.id);
    
    if (!user) return res.status(404).json({ message: "User not found" });
    
    
    if (username) user.username = username;
    if (email) user.email = email;
    if (phone) user.phone = phone;
    
    
    if (password) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);
    }
    
    await user.save();
    res.json({ message: "Profile updated successfully", user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});
router.get('/:id', async (req, res) => {
    
  try {
      const user = await Users.findById(req.params.id);
      if (!user) {
          return res.status(404).json({ message: 'Event not found' });
      }
      res.json(user);
  } catch (err) {
      res.status(500).json({ message: err.message });
  }
});
router.get('/', async (req, res) => {
  try {
      const events = await User.find();
      console.log(events)
      res.json(events);
  } catch (err) {
      res.status(500).json({ message: err.message });
  }
});
module.exports = router;
