const connection = require('../config/database'); // Import the connection object from the database.js file

const getAllUsers = async () => {
    let [results, fields] = await connection.query('SELECT * FROM Users');
    return results;
}

const getUserById = async (userId) => {
    let [results, fields] = await connection.query(
        `SELECT * FROM Users WHERE id = ?`, [userId]
    );
    return results;
}

module.exports = {
    getAllUsers,
    getUserById
}