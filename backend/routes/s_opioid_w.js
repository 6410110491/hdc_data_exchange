const express = require('express');
const router = express.Router();
const connectDB = require('../config/db');

// GET /api/tables/s_opioid_w/filter?pharma_code=<NA>&pid=1234567890123
// GET /api/tables/s_opioid_w/filter?pid=1234567890123
// GET /api/tables/s_opioid_w/filter?pharma_code=has
router.get('/tables/:table/filter', async (req, res) => {
    const table = req.params.table;
    const { pharma_code, pid } = req.query;

    try {
        const connection = await connectDB();

        let conditions = [];
        let params = [];

        if (pharma_code !== undefined) {
            if (pharma_code === '<NA>') {
                conditions.push("pharma_code = '<NA>'");
            } else {
                conditions.push("pharma_code != '<NA>'");
            }
        }

        if (pid) {
            conditions.push("pid = ?");
            params.push(pid);
        }

        let query = `SELECT * FROM \`${table}\``;
        if (conditions.length > 0) {
            query += ` WHERE ${conditions.join(' AND ')}`;
        }

        const [rows] = await connection.query(query, params);

        if (rows.length === 0) {
            return res.status(404).json({ error: 'ไม่พบข้อมูลที่ตรงกับเงื่อนไข' });
        }
        res.json(rows);
    } catch (error) {
        console.error('Table filter error:', error.message);
        res.status(500).json({ error: 'ไม่สามารถกรองข้อมูลได้' });
    }
});


router.get('/tables/:table/chart', async (req, res) => {
    const table = req.params.table;

    try {
        const connection = await connectDB();

        const [totalRows] = await connection.query(`SELECT COUNT(*) AS total FROM \`${table}\``);
        const [naRows] = await connection.query(`SELECT COUNT(*) AS na FROM \`${table}\` WHERE pharma_code = '<NA>'`);
        const [notNaRows] = await connection.query(`SELECT COUNT(*) AS notNa FROM \`${table}\` WHERE pharma_code != '<NA>'`);

        res.json({
            total: totalRows[0].total,
            na: naRows[0].na,
            notNa: notNaRows[0].notNa
        });
    } catch (error) {
        console.error('Chart data fetch error:', error.message);
        res.status(500).json({ error: 'ไม่สามารถดึงข้อมูลแผนภูมิได้' });
    }
});

module.exports = router;
