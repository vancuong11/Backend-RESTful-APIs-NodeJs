const { createServer } = require('node:http');// thư viện http của nodejs, dùng để tạo server

//Khai báo hostname và port để server lắng nghe
const hostname = '127.0.0.1'; // localhost -> có thể thay đổi
const port = 3000; // có thể lựa chọn thay đổi từ 0 - 65535, nhưng các port từ 0 - 1023 là các port mặc định của hệ thống, nên tránh sử dụng

//Tạo server và lắng nghe các request từ client
const server = createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('Hello World\nNovember 28, 2026 | Start Learning Node.js');
});

// Lắng nghe các request từ client
server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
});

// Ctrl + C to stop the server
// http://localhost:3000/
// http://127.0.0.1:3000/
// ------------------
// npx kill-port PORT
// hoặc cách dễ hơn nữa:
// - Khởi động lại máy tính :v
// hoặc
// Chạy project tại port khác :v