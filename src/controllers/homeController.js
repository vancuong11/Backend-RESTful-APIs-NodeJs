const connection = require('../config/database'); // Import the connection object from the database.js file

const handleGetHomePage = (req, res) => {
    //xử lý logic ở đây gọi dữ liệu từ database, xử lý dữ liệu, ...
    //gọi lại model
    return res.render('homePage.ejs') // sử dụng render trong template engine để render file home.ejs

}

const handleGetAcb = (req, res) => {
    res.render('sample.ejs') // sử dụng render trong template engine để render file sample.ejs
}

module.exports = {
    handleGetHomePage,
    handleGetAcb
}