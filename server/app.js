// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";
// import authRoutes from "./Router/authRoutes.js"

// const app = express();
// app.use(cors());
// app.use(express.json());

// mongoose.connect("mongodb://localhost:27017/restaurent-qr")
//   .then(() => console.log("MongoDB Connected"))
//   .catch(err => console.log(err));

// app.use("/api/auth", authRoutes);

// app.listen(5000, () => console.log("Server running at http://localhost:5000"));

import express from "express";
import dbConnect from "./config/database.js";
// import authRoutes from "./routes/auth.route.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();
//NOTE fn used for mongodb connection
dbConnect();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("THIS IS MY HOMEPAGE");
});

app.use("/api/v1/auth", authRoutes);

app.listen(3000, () => {
  console.log(`Server is running on 3000`);
});
