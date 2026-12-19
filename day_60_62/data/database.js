const mysql = require("mysql2/promise");

const pool = mysql.createPool({
    host: "localhost",
    database: "blog", 
    port: 3306, 
    user: "root", 
    password: "Nilo0#1361"
});


module.exports = pool;
