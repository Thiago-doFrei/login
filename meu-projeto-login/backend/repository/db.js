import mysql from "mysql2/promise";

const connection = await mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "misto21@",
  database: "sistema_login"
});

export { connection };