import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

// ===== Connexion Mongo =====
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Mongo connecté"))
  .catch((err) => console.error("❌ Erreur Mongo :", err));


// ===== Schemas =====

const actuSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    source: { type: String, required: true },
    date: { type: Date, default: Date.now },
    url: { type: String, default: "" },
    image: { type: String, default: "" },
  },
  { timestamps: true }
);

const scoreSchema = new mongoose.Schema(
  {
    homeTeam: String,
    awayTeam: String,
    homeScore: Number,
    awayScore: Number,
    homeLogo: String,
    awayLogo: String,
    status: String,
    gameDate: Date,
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const transfertSchema = new mongoose.Schema(
  {
    player: String,
    from: String,
    to: String,
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const equipeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    logo: { type: String, default: "" },
  },
  { timestamps: true }
);


// ===== Models =====
const Actu = mongoose.model("Actu", actuSchema);
const Score = mongoose.model("Score", scoreSchema);
const Transfert = mongoose.model("Transfert", transfertSchema);
const Equipe = mongoose.model("Equipe", equipeSchema);


// ===== Routes =====

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

app.get("/api/actus", async (req, res) => {
  const items = await Actu.find().sort({ date: -1 }).limit(20);
  res.json(items);
});

app.get("/api/scores", async (req, res) => {
  const items = await Score.find().sort({ date: -1 }).limit(20);
  res.json(items);
});

app.get("/api/transferts", async (req, res) => {
  const items = await Transfert.find().sort({ date: -1 }).limit(20);
  res.json(items);
});

app.get("/api/equipes", async (req, res) => {
  const items = await Equipe.find().sort({ name: 1 }).limit(50);
  res.json(items);
});


// ===== Start serveur =====
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`✅ API on http://localhost:${PORT}`);
});

