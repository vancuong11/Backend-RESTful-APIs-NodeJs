const connection = require('../config/database'); // Import the connection object from the database.js file

const handleGetHomePage = (req, res) => {
    //xử lý logic ở đây gọi dữ liệu từ database, xử lý dữ liệu, ...
    //gọi lại model
    return res.render('homePage.ejs') // sử dụng render trong template engine để render file home.ejs

}

const handleGetAcb = (req, res) => {
    res.render('sample.ejs') // sử dụng render trong template engine để render file sample.ejs
}

const createUser = (req, res) => {
    const { myName, email, city } = req.body; // Lấy dữ liệu từ body của request


    // Xử lý logic tạo người dùng mới ở đây

    // check rỗng dữ liệu
    if (!myName || !email || !city) {
        return res.status(400).json({ message: 'Missing required fields' });
    }
    // Insert dữ liệu vào database
    connection.query(`INSERT INTO 
        Users (email, name, city) 
        VALUES (?, ?, ?)`, [email, myName, city],
        (err, results) => {
            if (err) {
                res.send('User created Failed');
            }
            if (results) {
                res.send('User created successfully');
            }
        }
    )
}

module.exports = {
    handleGetHomePage,
    handleGetAcb,
    createUser
}