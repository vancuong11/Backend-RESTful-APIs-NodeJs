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

const updateUserById = async (userId, name, email, city) => {
    let [results, fields] = await connection.query(
        `UPDATE Users SET name = ?, email = ?, city = ? WHERE id = ?`, [name, email, city, userId]
    );
    return results;
}

const deleteUserById = async (userId) => {
    let [results, fields] = await connection.query(
        `DELETE FROM Users WHERE id = ?`, [userId]
    );
    return results;
}

module.exports = {
    getAllUsers,
    getUserById,
    updateUserById,
    deleteUserById
}