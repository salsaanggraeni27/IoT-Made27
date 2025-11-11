// server.js
import express from "express";
import cors from "cors";
import { db } from "./db.js";
import mqtt from "mqtt";

const app = express();
app.use(cors());
app.use(express.json());
const PORT = 3000;

// MQTT setup
const MQTT_BROKER = "mqtt://broker.hivemq.com";
const client = mqtt.connect(MQTT_BROKER);

client.on("connect", () => {
  console.log("✅ Terhubung ke broker MQTT");
  client.subscribe("iot/data", (err) => {
    if (err) console.error("❌ Gagal subscribe:", err);
    else console.log("📡 Subscribe ke topic: iot/data");
  });
});

client.on("message", async (topic, message) => {
  const data = message.toString();
  console.log(`📩 Pesan diterima di topic ${topic}: ${data}`);

  if (topic === "iot/data") {
    try {
      const { suhu, humidity, lux } = JSON.parse(data);
      const timestamp = new Date().toISOString().slice(0, 19).replace("T", " ");

      await db.execute(
        "INSERT INTO data_sensor (suhu, humidity, lux, timestamp) VALUES (?, ?, ?, ?)",
        [suhu, humidity, lux, timestamp]
      );

      console.log("✅ Data tersimpan ke database!");
    } catch (e) {
      console.error("❌ Data sensor tidak valid:", e);
    }
  }
});

// tes koneksi server
app.get("/", (req, res) => res.send("✅ Backend aktif!"));

// get data terbaru
app.get("/api/latest", async (req, res) => {
  try {
    const [rows] = await db.execute(
      "SELECT * FROM data_sensor ORDER BY id DESC LIMIT 1"
    );
    res.json(rows[0] || {});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// get seluruh data sensor
app.get("/api/data_sensor", async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM data_sensor");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => console.log(`🚀 Backend berjalan di http://localhost:${PORT}`));