const express = require('express'); // Import the express library

const app = express(); // khởi tạo biến app bằng cách gọi hàm express()
const port = 3000; // Khai báo biến port với giá trị 3000

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});