const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 5000;
const HOST = "0.0.0.0";
const DB_FILE = "./db.json";

app.use(cors());
app.use(express.json({ limit: "8mb" }));

function readDb() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(
      DB_FILE,
      JSON.stringify({ users: [], activities: [], goals: [], uploads: [] }, null, 2)
    );
  }

  return JSON.parse(fs.readFileSync(DB_FILE, "utf-8"));
}

function saveDb(db) {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

function calculateCarbon(category, type, quantity) {
  const factors = {
    transport: {
      car: 0.21,
      bus: 0.08,
      train: 0.04,
      bike: 0,
      walk: 0,
    },
    energy: {
      electricity: 0.82,
      lpg: 2.98,
    },
    food: {
      vegetarian: 1.5,
      chicken: 2.5,
      beef: 8,
      dairy: 1.8,
    },
    shopping: {
      clothes: 6,
      electronics: 25,
      plastic: 1.2,
    },
  };

  return Number(((factors[category]?.[type] || 0) * quantity).toFixed(2));
}

app.get("/", (req, res) => {
  res.send("EcoTrack backend is running");
});

app.post("/login", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Missing login fields" });
  }

  const db = readDb();
  let user = db.users.find((item) => item.email === email);

  if (!user) {
    user = {
      id: Date.now(),
      name,
      email,
      password,
      joined: new Date().toISOString().split("T")[0],
    };
    db.users.push(user);
    saveDb(db);
  }

  res.json({ id: user.id, name: user.name, email: user.email });
});

app.get("/activities", (req, res) => {
  const db = readDb();
  const email = req.query.email;
  res.json(db.activities.filter((activity) => activity.email === email));
});

app.post("/activities", (req, res) => {
  const { email, category, type, quantity, date, note } = req.body;

  if (!email || !category || !type || !quantity) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const db = readDb();
  const newActivity = {
    id: Date.now(),
    email,
    category,
    type,
    quantity: Number(quantity),
    carbon: calculateCarbon(category, type, Number(quantity)),
    date: date || new Date().toISOString().split("T")[0],
    note: note || "",
  };

  db.activities.push(newActivity);
  saveDb(db);
  res.status(201).json(newActivity);
});

app.delete("/activities/:id", (req, res) => {
  const db = readDb();
  db.activities = db.activities.filter(
    (activity) => activity.id !== Number(req.params.id)
  );
  saveDb(db);
  res.json({ message: "Activity deleted" });
});

app.get("/goal", (req, res) => {
  const db = readDb();
  const goal = db.goals.find((item) => item.email === req.query.email);
  res.json(goal || { weeklyGoal: 25 });
});

app.post("/goal", (req, res) => {
  const { email, weeklyGoal } = req.body;

  if (!email || !weeklyGoal) {
    return res.status(400).json({ message: "Missing goal fields" });
  }

  const db = readDb();
  const existingGoal = db.goals.find((item) => item.email === email);

  if (existingGoal) {
    existingGoal.weeklyGoal = Number(weeklyGoal);
  } else {
    db.goals.push({ email, weeklyGoal: Number(weeklyGoal) });
  }

  saveDb(db);
  res.json({ email, weeklyGoal: Number(weeklyGoal) });
});

app.get("/uploads", (req, res) => {
  const db = readDb();
  res.json(db.uploads.filter((upload) => upload.email === req.query.email));
});

app.post("/uploads", (req, res) => {
  const { email, title, description, fileName, fileType, fileData } = req.body;

  if (!email || !title || !description) {
    return res.status(400).json({ message: "Missing upload fields" });
  }

  const db = readDb();
  const upload = {
    id: Date.now(),
    email,
    title,
    description,
    fileName: fileName || "",
    fileType: fileType || "",
    fileData: fileData || "",
    date: new Date().toISOString().split("T")[0],
  };

  db.uploads.push(upload);
  saveDb(db);
  res.status(201).json(upload);
});

const server = app.listen(PORT, HOST, () => {
  console.log(`EcoTrack backend running on http://localhost:${PORT}`);
});

server.on("error", (error) => {
  console.error("Backend server error:", error.message);
});
