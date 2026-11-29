const express = require('express'); // Import the express library => Common Js
// import express from 'express'; // Import the express library => ES6 (Es Modules)

const app = express(); // khởi tạo biến app bằng cách gọi hàm express()
const port = 8080; // Khai báo biến port với giá trị 8080

// Khai báo Routes của ứng dụng
app.get('/', (req, res) => {
    res.send('Hello World!');
});

// Khai báo route /acb
app.get('/acb', (req, res) => {
    res.send('About page');
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});