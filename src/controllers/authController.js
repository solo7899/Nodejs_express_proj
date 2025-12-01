const jwt = require("jsonwebtoken");

const User = require("../models/User");
require("dotenv").config();

const register = async (req, res) => {
  const { username, password } = req.body;

  let existingUser;
  try {
    existingUser = await userExists(username);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
    return;
  }

  if (existingUser) {
    res.status(400).json({ message: "User already exists" });
    return;
  }

  const areValid = areInputsValid(username, password);

  if (!areValid) {
    res.status(400).json({ message: "Invalid  input" });
    return;
  }

  try {
    await User.create({ username, password });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
    return;
  }
  res.status(201).json({ message: "User registered successfully" });
};

const login = async (req, res) => {
  const { username, password } = req.body;

  let existingUser;
  try {
    existingUser = await userExists(username);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
    return;
  }

  if (!existingUser) {
    res.status(400).json({ message: "Invalid credentials" });
    return;
  }

  let isPasswordCorrect;
  try {
    isPasswordCorrect = await existingUser.comparePassword(password);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
    return;
  }

  if (!isPasswordCorrect) {
    res.status(400).json({ message: "Invalid credentials" });
    return;
  }

  const token = jwt.sign({ userId: existingUser._id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
  res
    .status(200)
    .json({ token: token, user: { username: existingUser.username } });
};

const areInputsValid = (username, password) => {
  if (!username || !password) return false;
  if (username.trim().length <= 0 || password.length < 6) return false;
  return true;
};

const userExists = async (username) => {
  try {
    return await User.findOne({ username });
  } catch (error) {
    console.log(error);
    throw error; // Re-throw error instead of returning true
  }
};

module.exports = {
  login,
  register,
};
