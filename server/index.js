const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();


app.use(cors({
  origin:"http://localhost:5173",
  methods:["GET","POST","PUT","DELETE"],
  credentials:true
}));
app.use(express.json());


const authRoutes = require("./routes/authRoutes");
const employeeRoutes = require("../server/routes/employeeRoutes");
// const adminRoutes = require("../server/seedAdmin")

app.use(authRoutes);
app.use( employeeRoutes);


mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
  });


const PORT = process.env.PORT ;

app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
});
