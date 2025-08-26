const express = require('express');
const router = express.Router();

const connectDB = require('../config/db');

router.get('', (req, res) => {
    res.json({ message: 'Hello World' });
});

router.get('/anc', async (req, res) => {
    const connection = connectDB();

    connection.query('SELECT * FROM s_anc_quality', (err, results) => {
        if (err) {
            console.error('Error executing query: ' + err.stack);
            res.status(500).send('Error fetching users');
            return;
        }
        res.json(results);
    });
})


module.exports = router;