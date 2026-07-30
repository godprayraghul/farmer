const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "100kb" }));
app.use(express.static(path.join(__dirname, "public")));

let nextVegetableId = 7;
let nextOrderId = 1;

const vegetables = [
  {
    id: 1,
    name: "Tomato",
    emoji: "🍅",
    price: 35,
    quantity: 45,
    farmer: "Kumar",
    phone: "9876543210",
    location: "Coimbatore"
  },
  {
    id: 2,
    name: "Carrot",
    emoji: "🥕",
    price: 55,
    quantity: 30,
    farmer: "Meena",
    phone: "9876543211",
    location: "Ooty"
  },
  {
    id: 3,
    name: "Brinjal",
    emoji: "🍆",
    price: 42,
    quantity: 28,
    farmer: "Murugan",
    phone: "9876543212",
    location: "Erode"
  },
  {
    id: 4,
    name: "Potato",
    emoji: "🥔",
    price: 32,
    quantity: 60,
    farmer: "Selvi",
    phone: "9876543213",
    location: "Tiruppur"
  },
  {
    id: 5,
    name: "Onion",
    emoji: "🧅",
    price: 48,
    quantity: 52,
    farmer: "Raja",
    phone: "9876543214",
    location: "Pollachi"
  },
  {
    id: 6,
    name: "Chilli",
    emoji: "🌶️",
    price: 70,
    quantity: 20,
    farmer: "Lakshmi",
    phone: "9876543215",
    location: "Salem"
  }
];

const orders = [];

function text(value) {
  return String(value ?? "").trim();
}

function positiveNumber(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

app.get("/api/health", (request, response) => {
  response.json({ status: "ok" });
});

app.get("/api/vegetables", (request, response) => {
  response.json(vegetables);
});

app.post("/api/vegetables", (request, response) => {
  const name = text(request.body.name);
  const farmer = text(request.body.farmer);
  const phone = text(request.body.phone);
  const location = text(request.body.location);
  const price = positiveNumber(request.body.price);
  const quantity = positiveNumber(request.body.quantity);
  const emoji = text(request.body.emoji) || "🥬";

  if (!name || !farmer || !phone || !location || !price || !quantity) {
    return response.status(400).json({
      message: "Please fill in every field with valid values."
    });
  }

  if (!/^[0-9]{10,15}$/.test(phone)) {
    return response.status(400).json({
      message: "Phone number must contain 10 to 15 digits."
    });
  }

  if (name.length > 40 || farmer.length > 50 || location.length > 60) {
    return response.status(400).json({
      message: "One or more text fields are too long."
    });
  }

  const vegetable = {
    id: nextVegetableId++,
    name,
    emoji,
    price: Number(price.toFixed(2)),
    quantity: Number(quantity.toFixed(2)),
    farmer,
    phone,
    location
  };

  vegetables.unshift(vegetable);
  return response.status(201).json(vegetable);
});

app.post("/api/orders", (request, response) => {
  const vegetableId = Number(request.body.vegetableId);
  const buyerName = text(request.body.buyerName);
  const buyerPhone = text(request.body.buyerPhone);
  const quantity = positiveNumber(request.body.quantity);

  if (!Number.isInteger(vegetableId) || !buyerName || !buyerPhone || !quantity) {
    return response.status(400).json({
      message: "Please enter valid order details."
    });
  }

  if (!/^[0-9]{10,15}$/.test(buyerPhone)) {
    return response.status(400).json({
      message: "Phone number must contain 10 to 15 digits."
    });
  }

  const vegetable = vegetables.find((item) => item.id === vegetableId);

  if (!vegetable) {
    return response.status(404).json({ message: "Vegetable not found." });
  }

  if (quantity > vegetable.quantity) {
    return response.status(400).json({
      message: `Only ${vegetable.quantity} kg is currently available.`
    });
  }

  vegetable.quantity = Number((vegetable.quantity - quantity).toFixed(2));

  const order = {
    id: nextOrderId++,
    vegetableId,
    vegetableName: vegetable.name,
    buyerName,
    buyerPhone,
    farmerPhone: vegetable.phone,
    quantity: Number(quantity.toFixed(2)),
    total: Number((quantity * vegetable.price).toFixed(2)),
    createdAt: new Date().toISOString()
  };

  orders.push(order);
  return response.status(201).json(order);
});

app.use("/api", (request, response) => {
  response.status(404).json({ message: "API route not found." });
});

app.use((error, request, response, next) => {
  console.error(error);
  response.status(500).json({ message: "Something went wrong on the server." });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Farmer Market is running at http://localhost:${PORT}`);
  });
}

module.exports = app;
