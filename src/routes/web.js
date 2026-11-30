const express = require('express'); // Import the express library => Common Js
const router = express.Router(); // Khởi tạo router để khai báo các route của ứng dụng


router.get('/', (req, res) => {
    res.send('Hello World! & Nodemon');
});

// Khai báo route /acb
router.get('/acb', (req, res) => {
    // res.send('About page');
    res.render('sample.ejs') // sử dụng render trong template engine để render file sample.ejs
});

module.exports = router; //export router để có thể sử dụng router trong các file khác