const db = require("./db");   // use "../db" if the file is in a subfolder

const everyone = db.prepare("SELECT * FROM employees").all();   // many rows
const one = db.prepare("SELECT * FROM employees WHERE id = ?").get(1);   // one row
db.prepare("INSERT INTO employees (name, dept) VALUES (?, ?)").run("Jane Doe", "HR");   // insert, update, delete