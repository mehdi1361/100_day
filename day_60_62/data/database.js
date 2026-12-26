const mysql = require("mysql2/promise");

const pool = mysql.createPool({
    host: "localhost",
    database: "blog", 
    port: 3306, 
    user: "root", 
    password: "K@ren#1402"
});


module.exports = pool;
