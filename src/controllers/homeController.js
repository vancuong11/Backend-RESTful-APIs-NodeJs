const connection = require('../config/database'); // Import the connection object from the database.js file

const handleGetHomePage = (req, res) => {
    //xử lý logic ở đây gọi dữ liệu từ database, xử lý dữ liệu, ...
    //gọi lại model
    // Simple query to test the database connection
    connection.query('SELECT * from Users', function (err, results, fields) {
        if (err) {
            console.error('Error executing query:', err);
            return;
        }
        console.log('Query results:', results);
    });
    res.send('Hello World! & Nodemon');

}

const handleGetAcb = (req, res) => {
    res.render('sample.ejs') // sử dụng render trong template engine để render file sample.ejs
}

module.exports = {
    handleGetHomePage,
    handleGetAcb
}