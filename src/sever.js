const express = require('express'); // Import the express library => Common Js
// import express from 'express'; // Import the express library => ES6 (Es Modules)
require('dotenv').config() // Import the dotenv library to load environment để lấy được dữ liệu từ file .env
const configViewEngine = require('./config/viewEngine'); // Import the configViewEngine function from the viewEngine.js file
const webRoutes = require('./routes/web'); // Import the webRoutes from the web.js file

const app = express(); // khởi tạo biến app bằng cách gọi hàm express()
const port = process.env.PORT || 8081; // lấy giá trị PORT từ file .env
const hostName = process.env.HOST_NAME; // lấy giá trị HOST_NAME từ file .env

const connection = require('./config/database'); // Import the connection object from the database.js file

app.use(express.json()); // Used to parse JSON bodies
app.use(express.urlencoded({ extended: true })); //Parse URL-encoded bodies use for form submissions

//config view engine
configViewEngine(app); // Gọi hàm configViewEngine và truyền biến app vào để cấu hình template engine cho ứng dụng


// Khai báo Routes của ứng dụng
app.use('/', webRoutes); // Gọi hàm webRoutes và truyền biến app vào để khai báo các route của ứng dụng

// Simple query to test the database connection
// connection.query('SELECT * from Users', function (err, results, fields) {
//     if (err) {
//         console.error('Error executing query:', err);
//         return;
//     }
//     console.log('Query results:', results);
// });

connection(); // Gọi hàm connection để kết nối với cơ sở dữ liệu

app.listen(port, hostName, () => {
    console.log(`Example app listening on port ${port}`);
});