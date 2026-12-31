const mysql = require('mysql2/promise'); // Import the mysql2 library để kết nối với cơ sở dữ liệu MySQL
require('dotenv').config() // Import the dotenv library to load environment để lấy được dữ liệu từ file .env
const mongoose = require('mongoose'); // Import the mongoose library to connect to MongoDB

// create the connection to database with docker
// const connection = mysql.createConnection({
//     host: process.env.DB_HOST,
//     port: process.env.DB_PORT, // default 3306
//     user: process.env.DB_USER,
//     password: process.env.DB_PASSWORD,
//     database: process.env.DB_NAME,
// })


// const connection = mysql.createPool({
//     host: process.env.DB_HOST,
//     port: process.env.DB_PORT, // default 3306
//     user: process.env.DB_USER,
//     password: process.env.DB_PASSWORD,
//     database: process.env.DB_NAME,
//     waitForConnections: true, // Enable waiting for connections when the pool is full
//     connectionLimit: 10, // Maximum number of connections in the pool
//     queueLimit: 0 // Unlimited queueing for connections
// })

// create the connection to database with mongoDB

// Source - https://stackoverflow.com/a/70723327
// Posted by Kemal Akçıl
// Retrieved 2026-12-31, License - CC BY-SA 4.0

const dbState = [{
    value: 0,
    label: "disconnected"
},
{
    value: 1,
    label: "connected"
},
{
    value: 2,
    label: "connecting"
},
{
    value: 3,
    label: "disconnecting"
}];


const connection = async () => {
    // Or:
    try {
        await mongoose.connect('mongodb://root:123456@localhost:27018');
        const state = Number(mongoose.connection.readyState);
        console.log(dbState.find(f => f.value == state).label, "to db"); // connected to db
    } catch (error) {
        // handleError(error);
        console.log('err connection db: ', error);

    }
}


module.exports = connection; // Export the connection object to be used in other files