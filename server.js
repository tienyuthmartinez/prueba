const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
});

db.query("CREATE DATABASE IF NOT EXISTS crud", (err) => {
  if (err) throw err;
  console.log("✅ Base de datos 'crud' verificada o creada.");

  db.changeUser({ database: "crud" }, (err) => {
    if (err) throw err;

    const createTable = `
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL UNIQUE,
        phone VARCHAR(20) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    db.query(createTable, (err) => {
      if (err) throw err;
      console.log("✅ Tabla 'users' verificada o creada.");

      const checkData = "SELECT COUNT(*) AS count FROM users";
      db.query(checkData, (err, result) => {
        if (err) throw err;
        const count = result[0].count;

        if (count === 0) {
          const seedData = `
            INSERT INTO users (name, email, phone)
            VALUES
              ('Valeria Rojas', 'valeria.rojas@example.com', '555-1023'),
              ('Andrés Molina', 'andres.molina@example.com', '555-2045'),
              ('Camila Rivera', 'camila.rivera@example.com', '555-3067'),
              ('Diego Herrera', 'diego.herrera@example.com', '555-4089'),
             ('Sofía Martínez', 'sofia.martinez@example.com', '555-5101');

          `;
          db.query(seedData, (err) => {
            if (err) throw err;
            console.log("✅ Datos iniciales insertados en la tabla 'users'.");
          });
        } else {
          console.log("ℹ️ La tabla 'users' ya tiene registros, no se insertaron datos iniciales.");
        }
      });
    });
  });
});

app.get("/users", (req, res) => {
  db.query("SELECT * FROM users ORDER BY id DESC", (err, results) => {
    if (err) {
      console.error("Error al obtener usuarios:", err);
      res.status(500).send("Error del servidor");
    } else {
      res.json(results);
    }
  });
});

app.put("/users/:id", (req, res) => {
  const { id } = req.params;
  const { name, email, phone } = req.body;

  db.query(
    "UPDATE users SET name = ?, email = ?, phone = ? WHERE id = ?",
    [name, email, phone, id],
    (err, result) => {
      if (err) {
        console.error("Error al actualizar usuario:", err);
        res.status(500).send("Error al actualizar usuario");
      } else {
        res.sendStatus(200);
      }
    }
  );
});


app.post("/users", (req, res) => {
  const { name, email, phone } = req.body;
  db.query(
    "INSERT INTO users (name, email, phone) VALUES (?, ?, ?)",
    [name, email, phone],
    (err, result) => {
      if (err) {
        console.error("Error al insertar usuario:", err);
        res.status(500).send("Error al insertar usuario");
      } else {
        res.status(201).send({ id: result.insertId, name, email, phone });
      }
    }
  );
});

app.delete("/users/:id", (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM users WHERE id = ?", [id], (err, result) => {
    if (err) {
      console.error("Error al eliminar usuario:", err);
      res.status(500).send("Error al eliminar usuario");
    } else {
      res.sendStatus(204);
    }
  });
});


app.listen(3001, () => {
  console.log("🚀 Servidor backend corriendo en http://localhost:3001");
});
