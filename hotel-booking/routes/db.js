const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "123456",
  database: "exam_db",
});

db.connect((err) => {
  if (err) console.log(err);
  else console.log("DB connected");
});

module.exports = db;