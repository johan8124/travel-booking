const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

const BOOKINGS_FILE = "./bookings.json";

const readBookings = () => {
  if (!fs.existsSync(BOOKINGS_FILE)) return [];
  return JSON.parse(fs.readFileSync(BOOKINGS_FILE, "utf8"));
};

const writeBookings = (bookings) => {
  fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(bookings, null, 2));
};

const destinations = [
  {
    id: 1,
    name: "Bali Beach Resort",
    location: "Bali, Indonesia",
    category: "Beach",
    price: 1200,
    duration: "7 Days",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400",
    description: "Relax on pristine beaches with crystal clear waters."
  },
  {
    id: 2,
    name: "Swiss Alps Adventure",
    location: "Interlaken, Switzerland",
    category: "Mountain",
    price: 2500,
    duration: "5 Days",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400",
    description: "Experience breathtaking mountain views and skiing."
  },
  {
    id: 3,
    name: "Tokyo City Tour",
    location: "Tokyo, Japan",
    category: "City",
    price: 1800,
    duration: "6 Days",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400",
    description: "Explore the vibrant culture and cuisine of Tokyo."
  },
  {
    id: 4,
    name: "Amazon Jungle Expedition",
    location: "Manaus, Brazil",
    category: "Adventure",
    price: 2200,
    duration: "8 Days",
    image: "https://images.unsplash.com/photo-1516934024742-b461fba47600?w=400",
    description: "Adventure through the world's largest rainforest."
  },
  {
    id: 5,
    name: "Maldives Paradise",
    location: "Malé, Maldives",
    category: "Beach",
    price: 3500,
    duration: "5 Days",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400",
    description: "Stay in overwater bungalows with private pools."
  },
  {
    id: 6,
    name: "Himalaya Trek",
    location: "Kathmandu, Nepal",
    category: "Mountain",
    price: 1500,
    duration: "10 Days",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400",
    description: "Trek to Everest Base Camp with expert guides."
  }
];

app.get("/api/destinations", (req, res) => {
  res.json(destinations);
});

app.get("/api/destinations/:category", (req, res) => {
  const category = req.params.category;
  if (category === "All") {
    res.json(destinations);
  } else {
    res.json(destinations.filter(d => d.category === category));
  }
});

app.get("/api/bookings", (req, res) => {
  res.json(readBookings());
});

app.post("/api/bookings", (req, res) => {
  const bookings = readBookings();
  const booking = {
    _id: Date.now().toString(),
    ...req.body,
    bookedAt: new Date().toISOString()
  };
  bookings.push(booking);
  writeBookings(bookings);
  res.status(201).json(booking);
});

app.delete("/api/bookings/:id", (req, res) => {
  let bookings = readBookings();
  bookings = bookings.filter(b => b._id !== req.params.id);
  writeBookings(bookings);
  res.json({ message: "Booking cancelled" });
});

app.listen(5000, () => console.log("Server on port 5000"));