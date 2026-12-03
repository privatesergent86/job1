const fs = require("fs");
const path = require("path");
const db = require("./db");

db.exec(fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8"));
console.log("Database ready");