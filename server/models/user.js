// const mongoose = require("mongoose");

// const userSchema = new mongoose.Schema({
//   name: { type: String },
//   email: { type: String },
//   passwordHash: { type: String },
//   isActive: { type: Boolean },
//   refreshToken: { type: String }
// });

// module.exports = mongoose.model("User", userSchema);

//module => commonjs / es6

import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
  },
  email: {
    type: String,
  },
  phone: {
    type: Number,
  },
  passwordHash: {
    type: String,
  },
  accountTypes: {
    type: String,
    enum: ["REGISTERED", "GUEST"],
    default: "REGISTERED",
  },
  role: {
    type: String,
    enum: ["customer", "admin"],
    default: "customer",
  },
  isActive: {
    type: Boolean,
  },
  totalSpend: {
    type: Number,
  },
  totalOrders: {
    type: Number,
  },
  loyaltyPoints: {
    type: Number,
  },
  refreshToken: {
    type: String,
  },
  refreshTokenExpiresTime: {
    type: Date,
  },
  lastlogin: {
    type: Date,
    default: null,
  },
});

const User = mongoose.model("User", userSchema);

export default User;

//mongodbatlas => api integration

//login register => auth

//redux toolkit => async thunk api call => slice main data manage karo
