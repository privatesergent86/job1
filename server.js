// HR Pulse backend: Express + SQLite.
// Run from this folder:  npm install express better-sqlite3  then  node server.js
const express = require("express");
const Database = require("better-sqlite3");
const path = require("path");

const SHIFT_START = "08:00", GRACE_MINUTES = 15;
const toMin = t => { const [h, m] = t.split(":"); return +h * 60 + +m; };
const LIMIT = toMin(SHIFT_START) + GRACE_MINUTES;
const iso = d => d.toLocaleDateString("en-CA"); // YYYY-MM-DD in local time

// ---------- database ----------
const db = new Database(path.join(__dirname, "hr_pulse.db"));
db.exec(`
  CREATE TABLE IF NOT EXISTS employees (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    dept TEXT
  );
  CREATE TABLE IF NOT EXISTS punches (
    id INTEGER PRIMARY KEY,
    employee_id INTEGER NOT NULL REFERENCES employees(id),
    punched_at TEXT NOT NULL  -- 'YYYY-MM-DD HH:MM'
  );
`);

// Test data so the frontend shows something on the first run.
if (db.prepare("SELECT COUNT(*) AS n FROM employees").get().n === 0) {
  const addE = db.prepare("INSERT INTO employees (name, dept) VALUES (?, ?)");
  const addP = db.prepare("INSERT INTO punches (employee_id, punched_at) VALUES (?, ?)");
  const today = iso(new Date());
  db.transaction(() => {
    [["Amina Wanjiru", "Finance", ["07:52", "17:03"]],
     ["Brian Otieno", "Sales", ["08:35", "17:10"]],
     ["Cynthia Mutua", "HR", ["07:58"]],
     ["Daniel Kipchirchir", "IT", []]].forEach(([name, dept, times]) => {
      const id = addE.run(name, dept).lastInsertRowid;
      times.forEach(t => addP.run(id, today + " " + t));
    });
  })();
}

// One row per employee for one day: first punch = in, last punch = out.
// A single punch means the clock-out is missing.
const dayQuery = db.prepare(`
  SELECT e.id, e.name, e.dept,
         MIN(substr(p.punched_at, 12, 5)) AS first,
         MAX(substr(p.punched_at, 12, 5)) AS last,
         COUNT(p.id) AS n
  FROM employees e
  LEFT JOIN punches p
    ON p.employee_id = e.id AND substr(p.punched_at, 1, 10) = ?
  GROUP BY e.id
  ORDER BY e.name
`);
const dayRows = date => dayQuery.all(date).map(r => ({
  id: r.id, name: r.name, dept: r.dept, date,
  in: r.n ? r.first : null,
  out: r.n > 1 ? r.last : null
}));

function statusOf(r) {
  if (!r.in) return "absent";
  if (!r.out) return "missing";
  return toMin(r.in) > LIMIT ? "late" : "present";
}

// ---------- API ----------
const app = express();

app.get("/api/attendance", (req, res) => {
  const from = req.query.from || iso(new Date());
  const to = req.query.to || from;
  const q = (req.query.q || "").toLowerCase();
  const { dept = "", status = "" } = req.query;

  let rows = [];
  const end = new Date(to + "T00:00:00");
  const d = new Date(from + "T00:00:00");
  for (let i = 0; d <= end && i < 31; i++, d.setDate(d.getDate() + 1)) {
    rows.push(...dayRows(iso(d)));
  }
  rows = rows.filter(r =>
    (!q || r.name.toLowerCase().includes(q)) &&
    (!dept || r.dept === dept) &&
    (!status || statusOf(r) === status));
  res.json(rows);
});

app.get("/api/attendance/weekly", (req, res) => {
  const now = new Date();
  const monday = new Date(now);
  monday.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  const out = [];
  for (let i = 0; i < 5; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    if (d > now) break; // don't show days that haven't happened yet
    const c = { present: 0, late: 0, absent: 0 };
    dayRows(iso(d)).forEach(r => {
      if (!r.in) c.absent++;
      else if (toMin(r.in) > LIMIT) c.late++;
      else c.present++;
    });
    out.push({ day: d.toLocaleDateString("en-US", { weekday: "short" }), ...c });
  }
  res.json(out);
});

app.get("/api/departments", (req, res) => {
  const rows = db.prepare("SELECT DISTINCT dept FROM employees WHERE dept IS NOT NULL ORDER BY dept").all();
  res.json(rows.map(r => r.dept));
});

// ---------- serve the frontend (the folder above /server) ----------
const root = path.join(__dirname, "..");
app.use("/css", express.static(path.join(root, "css")));
app.use("/js", express.static(path.join(root, "js")));
app.get(["/", "/index.html"], (req, res) => res.sendFile(path.join(root, "index.html")));
app.get("/attendance.html", (req, res) => res.sendFile(path.join(root, "attendance.html")));

app.listen(3000, () => console.log("HR Pulse running at http://localhost:3000"));
