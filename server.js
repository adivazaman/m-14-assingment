const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();

app.use(express.json());
app.use(cookieParser());

// Middleware
app.use((req, res, next) => {
  console.log("Request Received");
  next();
});

// Home Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to Express Server",
  });
});

// Controller
const getUser = (req, res) => {
  res.json({
    name: "John Doe",
    role: "Student",
  });
};

// User Route
app.get("/user", getUser);

// Login Route
app.get("/login", (req, res) => {
  res.cookie("user", "john");
  res.send("Cookie Set Successfully");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server Running on Port ${PORT}`);
});