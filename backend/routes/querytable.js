const express = require('express');
const router = express.Router();
const connectDB = require('../config/db');

router.get('/tables/:name', async (req, res) => {
    const tableName = req.params.name;

    try {
        const connection = await connectDB();
        const [rows] = await connection.query(`SELECT * FROM \`${tableName}\``); 
        res.json(rows);
    } catch (error) {
        console.error('Table fetch error:', error.message);
        res.status(500).json({ error: `ไม่สามารถอ่านข้อมูลจากตาราง '${tableName}' ได้` });
    }
});


router.get('/gettables', async (req, res) => {
    try {
        const connection = await connectDB();
        const [tablesName] = await connection.query('SHOW TABLES;');

        const dbKey = Object.keys(tablesName[0])[0];
        const tableList = tablesName.map(row => row[dbKey]);

        res.json(tableList);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: `ไม่สามารถอ่านชื่อตารางได้` });
    }
});


module.exports = router;
