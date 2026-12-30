const mysql = require('mysql2/promise'); // Import the mysql2 library để kết nối với cơ sở dữ liệu MySQL
require('dotenv').config() // Import the dotenv library to load environment để lấy được dữ liệu từ file .env


// create the connection to database with docker
// const connection = mysql.createConnection({
//     host: process.env.DB_HOST,
//     port: process.env.DB_PORT, // default 3306
//     user: process.env.DB_USER,
//     password: process.env.DB_PASSWORD,
//     database: process.env.DB_NAME,
// })


const connection = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT, // default 3306
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true, // Enable waiting for connections when the pool is full
    connectionLimit: 10, // Maximum number of connections in the pool
    queueLimit: 0 // Unlimited queueing for connections
})

module.exports = connection; // Export the connection object to be used in other files