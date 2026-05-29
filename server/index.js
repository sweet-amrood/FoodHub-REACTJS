const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const EmployeeModel = require('./models/employee');
const OrderModel = require('./models/order'); 

const app = express();
app.use(express.json());
app.use(cors());


mongoose.connect('mongodb://localhost:27017/employee')
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("connection error:", err));


app.post("/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, message: "Email and password are required" });
  }
  EmployeeModel.findOne({ email })
    .then((user) => {
      if (!user) {
        return res.status(404).json({ success: false, message: "User not found" });
      }
      if (user.password !== password) {
        return res.status(401).json({ success: false, message: "Invalid password" });
      }
      res.json({
        success: true,
        user: { email: user.email, name: user.name || user.email },
      });
    })
    .catch((err) => res.status(500).json({ success: false, message: err.message }));
});


app.post('/register', (req, res) => {
  const { name, email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }
  EmployeeModel.findOne({ email })
    .then((existing) => {
      if (existing) {
        return res.status(409).json({ message: "Email already registered" });
      }
      return EmployeeModel.create({ name: name || email, email, password });
    })
    .then((employee) => {
      if (!employee) return;
      res.status(201).json({
        success: true,
        user: { email: employee.email, name: employee.name },
      });
    })
    .catch((err) => res.status(500).json({ message: err.message }));
});

app.post('/placeOrder', (req, res) => {
  console.log("Received order:", req.body);
  const { cartItems, totalBill, address, paymentMethod } = req.body;


  if (!cartItems || !totalBill || !address || !paymentMethod) {
    return res.status(400).json({ message: "Missing required fields", body: req.body });
  }

  
  const orderNumber = `ORD-${Math.floor(Math.random() * 10000)}`;


  const newOrder = {
    orderNumber,
    cartItems,
    totalBill,
    address,
    paymentMethod,
  };

 
  OrderModel.create(newOrder)
    .then(order => res.status(200).json({ message: 'Order placed successfully', order }))
    .catch(err => res.status(500).json({ message: 'Error placing order', error: err.message }));
});


app.listen(5000, () => {
  console.log("🚀 Server started on http://localhost:5000");
});
