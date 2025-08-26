const mysql = require('mysql2/promise');

const connectDB = async () => {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'hdc_db'
    });

    console.log('Connected to MySQL Successfully'); 
    return connection;
};

module.exports = connectDB;
