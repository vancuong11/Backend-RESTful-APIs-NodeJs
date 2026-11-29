const express = require('express'); // Import the express library => Common Js
// import express from 'express'; // Import the express library => ES6 (Es Modules)
const path = require('path'); // Import the path library => Common Js
require('dotenv').config() // Import the dotenv library to load environment để lấy được dữ liệu từ file .env

const app = express(); // khởi tạo biến app bằng cách gọi hàm express()
const port = process.env.PORT || 8081; // lấy giá trị PORT từ file .env
const hostName = process.env.HOST_NAME; // lấy giá trị HOST_NAME từ file .env


//config template engine
app.set('views', path.join(__dirname, 'views')); // Thư mục chứa các file template
app.set('view engine', 'ejs')

//config static file: Imgaes, CSS, JS
app.use(express.static(path.join(__dirname, 'public'))); // Thư mục chứa các file tĩnh (css, js, images, ...)

// Khai báo Routes của ứng dụng
app.get('/', (req, res) => {
    res.send('Hello World! & Nodemon');
});

// Khai báo route /acb
app.get('/acb', (req, res) => {
    // res.send('About page');
    res.render('sample.ejs') // sử dụng render trong template engine để render file sample.ejs
});

app.listen(port, hostName, () => {
    console.log(`Example app listening on port ${port}`);
});