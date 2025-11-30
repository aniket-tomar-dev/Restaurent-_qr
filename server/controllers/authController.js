// const User = require("../models/user"); // 100% correct
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");

// // 🟢 SIGNUP
// exports.signup = async (req, res) => {
//   try {
//     const { name, email, password } = req.body;

//     // Check user exists
//     const userExists = await User.findOne({ email });
//     if (userExists)
//       return res.status(400).json({ message: "User already exists!" });

//     // Hash password
//     const salt = await bcrypt.genSalt(10);
//     const passwordHash = await bcrypt.hash(password, salt);

//     // Create user
//     const user = await User.create({ name, email, passwordHash });

//     res.status(201).json({ message: "Signup successful", user });
//   } catch (error) {
//     res.status(500).json({ message: "Signup Error", error });
//   }
// };

// // 🔵 LOGIN
// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });
//     if (!user)
//       return res.status(404).json({ message: "User not found!" });

//     const isMatch = await bcrypt.compare(password, user.passwordHash);
//     if (!isMatch)
//       return res.status(400).json({ message: "Invalid credentials!" });

//     const token = jwt.sign(
//       { id: user._id },
//       process.env.JWT_SECRET || "SECRET_KEY",
//       { expiresIn: "1h" }
//     );

//     res.json({ message: "Login Successful", token, user });
//   } catch (error) {
//     res.status(500).json({ message: "Login Error", error });
//   }
// };

import User from "../models/user.js";
import bcrypt from "bcrypt";
import { generateAccessToken, generateRefreshToken } from "../utils/jwt.js";
export const register = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    //check if user is registered
    const userData = await User.findOne({ email });
    //  data mila =>   {name : "ritesh" , 'email':'ritesh@gmail.com'} // data nhi mila => null
    if (userData) {
      res.status(400).json({
        message: "you are already registered , Please login",
      });
    }

    //if user is not registered , hash the password
    const passwordHash = await bcrypt.hash(password, 12);
    const data = { name, email, phone, passwordHash };
    const newUser = await User.create(data);
    res.status(201).json({
      messsage: "success",
      data: newUser,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//form register => email + password + name + phone

export const Login = async (req, res) => {
  try {
    //steps
    //email or password
    const { email, password } = req.body;
    //step1 email se mujhe ko check karna hain => user account hain ya nhi
    const user = await User.findOne({ email });
    console.log(user);
    //  if user exist
    //  {
    //     _id: new ObjectId('692801bcd144d881c61e0ff3'),
    //     name: 'ritesh',
    //     email: 'ritesh@gmail.com',
    //     phone: 4324324,
    //     passwordHash: '$2b$12$ikfk1e5NbuzbEp0AI1xYHeht6Rv/JmYonszru.JlK5Ve//RGEN1Ge',
    //     accountTypes: 'REGISTERED',
    //     role: 'customer',
    //     lastlogin: 2025-11-27T07:46:01.267Z,
    //     __v: 0
    //   }
    if (!user) {
      res.status(400).json({
        message: `There is no account with ${email} , Please create an account and try again`,
      });
    }
    const isPasswordMatch = await bcrypt.compare(password, user.passwordHash);
    //  console.log(isPasswordMatch)
    const accessToken = generateAccessToken({
      name: user.name,
      email: user.email,
      role: user.role,
    });
    const refreshToken = generateRefreshToken({
      name: user.name,
      email: user.email,
      role: user.role,
    });

    user.refreshToken = refreshToken;
    user.refreshTokenExpiresTime = new Date(
      Date.now() + 7 * 24 * 60 * 60 * 1000
    );
    user.lastlogin = new Date();
    await user.save();

    res.status(200).json({
      data: user,
      accessToken,
      refreshToken,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
