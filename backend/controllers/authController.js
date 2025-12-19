const User = require("../models/UserModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const SECRET = "NYKAACLONESECRET";

// REGISTER
exports.register = async (req, res) => {
  try {
    const { email, password, name, phone } = req.body;

    // Check if user exists
    const exists = await User.findOne({ email });
    if (exists) {
      return res.json({ message: "Account already exists" });
    }

    // Create user
    const newUser = new User({ email, password, name, phone });
    await newUser.save();

    // Token
    const token = jwt.sign({ id: newUser._id }, SECRET, { expiresIn: "1h" });

    res.json({
      message: "Registered successfully",
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email
      }
    });

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.json({ message: "Account does not exist" });

    // Compare password
    const match = await bcrypt.compare(password, user.password);

    if (!match) return res.json({ message: "Incorrect password" });

    // Create token
    const token = jwt.sign({ id: user._id }, SECRET, { expiresIn: "1h" });

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// VERIFY TOKEN
exports.verify = (req, res) => {
  const { token } = req.body;

  jwt.verify(token, SECRET, (err, decoded) => {
    if (err) return res.json({ message: "Token invalid" });

    res.json({ userId: decoded.id });
  });
};




