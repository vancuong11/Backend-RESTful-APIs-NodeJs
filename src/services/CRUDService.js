const connection = require('../config/database'); // Import the connection object from the database.js file

const getAllUsers = async () => {
    let [results, fields] = await connection.query('SELECT * FROM Users');
    return results;
}

module.exports = {
    getAllUsers
}