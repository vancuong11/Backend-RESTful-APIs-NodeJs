const connection = require('../config/database'); // Import the connection object from the database.js file
const { getAllUsers, getUserById, updateUserById, deleteUserById } = require('../services/CRUDService'); // Import the getAllUsers function from the CRUDService.js file

const handleGetHomePage = async (req, res) => {
    //xử lý logic ở đây gọi dữ liệu từ database, xử lý dữ liệu, ...

    let results = await getAllUsers(); // Gọi hàm getAllUsers từ CRUDService.js để lấy dữ liệu từ database
    // lấy dữ liệu từ database và render ra file homePage.ejs
    return res.render('homePage.ejs', { listUsers: results }) // sử dụng render trong template engine để render file home.ejs

}

const handleGetAcb = (req, res) => {
    res.render('sample.ejs') // sử dụng render trong template engine để render file sample.ejs
}

const createUser = async (req, res) => {
    const { myName, email, city } = req.body; // Lấy dữ liệu từ body của request


    // Xử lý logic tạo người dùng mới ở đây

    // check rỗng dữ liệu
    if (!myName || !email || !city) {
        return res.status(400).json({ message: 'Missing required fields' });
    }
    // Insert dữ liệu vào database
    let [results, fields] = await connection.query(
        `INSERT INTO Users (email, name, city) VALUES (?, ?, ?)`, [email, myName, city],)
    res.redirect('/'); // Redirect về trang chủ sau khi tạo thành công
    // connection.query(`INSERT INTO 
    //     Users (email, name, city) 
    //     VALUES (?, ?, ?)`, [email, myName, city],
    //     (err, results) => {
    //         if (err) {
    //             res.send('User created Failed');
    //         }
    //         if (results) {
    //             res.send('User created successfully');
    //         }
    //     }
    // )
}

const GetCreateUser = async (req, res) => {
    res.render('createUser.ejs') // sử dụng render trong template engine để render file createUser.ejs
}

const GetEditUser = async (req, res) => {
    let userId = req.params.id; // Lấy id từ params của request
    let results = await getUserById(userId); // Gọi hàm getUserById từ CRUDService.js để lấy dữ liệu từ database

    // check nếu không có dữ liệu thì trả về rỗng
    let user = results && results.length > 0 ? results[0] : {};

    res.render('editUser.ejs', { userEdit: user }) // sử dụng render trong template engine để render file editUser.ejs
}

const updateUser = async (req, res) => {
    const { id, myName, email, city } = req.body; // Lấy dữ liệu từ body của request

    // Xử lý logic cập nhật người dùng ở đây
    await updateUserById(id, myName, email, city); // Gọi hàm updateUserById từ CRUDService.js để cập nhật dữ liệu vào database

    // res.send('User updated successfully');

    // Redirect về trang chủ sau khi cập nhật thành công
    res.redirect('/');
}

const deleteUser = async (req, res) => {
    let userId = req.params.id; // Lấy id từ params của request

    // Xử lý logic xóa người dùng ở đây
    await deleteUserById(userId); // Gọi hàm deleteUserById từ CRUDService.js để xóa dữ liệu khỏi database

    // Redirect về trang chủ sau khi xóa thành công
    res.redirect('/');
}


module.exports = {
    handleGetHomePage,
    handleGetAcb,
    createUser,
    GetCreateUser,
    GetEditUser,
    updateUser,
    deleteUser
}