const express = require('express'); // Import the express library => Common Js
const router = express.Router(); // Khởi tạo router để khai báo các route của ứng dụng
const { handleGetHomePage, handleGetAcb, createUser, GetCreateUser, GetEditUser, updateUser, deleteUser } = require('../controllers/homeController'); // Import the homeController từ file homeController.js

router.get('/', handleGetHomePage); // Khai báo route / và gọi hàm handleGetHomePage từ homeController.js

// Khai báo route /acb
router.get('/acb', handleGetAcb); // Khai báo route /acb và gọi hàm hanleGetAcb từ homeController.js

// Khai báo route /create-user
router.post('/create-user', createUser);

// Khai báo route /update-user
router.post('/update-user', updateUser);

// Khai báo route /delete-user sử dung params
router.post('/delete-user/:id', deleteUser);

// Khai báo route /create-user
router.get('/create', GetCreateUser);

// Khai báo route /edit-user sử dung params
router.get('/edit/:id', GetEditUser);


module.exports = router; //export router để có thể sử dụng router trong các file khác