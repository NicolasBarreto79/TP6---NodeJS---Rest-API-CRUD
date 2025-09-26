const express = require("express");
const pool = require("./db");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// ---------------------- CRUD USERS ----------------------

// CREATE
app.post("/users", async (req, res) => {
  const { name, email } = req.body;
  try {
    const q = "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *";
    const { rows } = await pool.query(q, [name, email]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error("CREATE /users error:", err);
    res.status(500).json({ error: "Error al crear usuario" });
  }
});

// READ ALL
app.get("/users", async (_req, res) => {
  try {
    const { rows } = await pool.query("SELECT * FROM users ORDER BY id ASC");
    res.json(rows);
  } catch (err) {
    console.error("GET /users error:", err);
    res.status(500).json({ error: "Error al obtener usuarios" });
  }
});

// READ ONE
app.get("/users/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const { rows } = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
    if (rows.length === 0) return res.status(404).json({ error: "Usuario no encontrado" });
    res.json(rows[0]);
  } catch (err) {
    console.error("GET /users/:id error:", err);
    res.status(500).json({ error: "Error al obtener usuario" });
  }
});

// UPDATE
app.put("/users/:id", async (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;
  try {
    const q = "UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING *";
    const { rows } = await pool.query(q, [name, email, id]);
    if (rows.length === 0) return res.status(404).json({ error: "Usuario no encontrado" });
    res.json(rows[0]);
  } catch (err) {
    console.error("PUT /users/:id error:", err);
    res.status(500).json({ error: "Error al actualizar usuario" });
  }
});

// DELETE
app.delete("/users/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const { rows } = await pool.query("DELETE FROM users WHERE id = $1 RETURNING *", [id]);
    if (rows.length === 0) return res.status(404).json({ error: "Usuario no encontrado" });
    res.json({ message: "Usuario eliminado", user: rows[0] });
  } catch (err) {
    console.error("DELETE /users/:id error:", err);
    res.status(500).json({ error: "Error al eliminar usuario" });
  }
});

// ---------------------- SERVER ----------------------
const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`API corriendo en http://localhost:${PORT}`);
});
