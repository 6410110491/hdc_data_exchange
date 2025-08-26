const express = require('express');
const router = express.Router();


const multer = require('multer');
const pathTo7zip = require('7zip-bin').path7za;
const { extractFull } = require('node-7z');
const path = require('path');
const fs = require('fs');
const XLSX = require('xlsx');
const upload = multer({ dest: 'uploads/' });

const connectDB = require('../config/db');

router.post('/upload', upload.single('zipfile'), async (req, res) => {
    const zipPath = req.file.path;
    const password = req.body.password;
    const tableName = req.body.tableName;

    if (!password || !tableName) {
        return res.status(400).json({ error: 'Password and Table name are required' });
    }

    const extractPath = `uploads/${Date.now()}`;
    fs.mkdirSync(extractPath);

    try {
        const connection = await connectDB();

        await new Promise((resolve, reject) => {
            const stream = extractFull(zipPath, extractPath, {
                password,
                $bin: pathTo7zip,
                $progress: false,
            });
            stream.on('end', resolve);
            stream.on('error', reject);
        });

        const files = fs.readdirSync(extractPath).filter(f => f.endsWith('.xlsx'));
        if (files.length === 0) throw new Error('No Excel files found in zip');

        const fullPath = path.join(extractPath, files[0]);
        const workbook = XLSX.readFile(fullPath);
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(sheet, { defval: null });

        if (jsonData.length === 0) throw new Error('Excel file is empty');

        const columns = Object.keys(jsonData[0]);

        await connection.query(`DROP TABLE IF EXISTS \`${tableName}\``);
        const createTableSQL = `
            CREATE TABLE IF NOT EXISTS \`${tableName}\` (
                ${columns.map(col => `\`${col}\` VARCHAR(255)`).join(', ')}
            )
        `;
        await connection.query(createTableSQL);

        for (const row of jsonData) {
            const values = columns.map(col => row[col]);
            const placeholders = columns.map(() => '?').join(', ');
            const insertSQL = `
                INSERT INTO \`${tableName}\` (${columns.map(col => `\`${col}\``).join(', ')})
                VALUES (${placeholders})
            `;
            await connection.query(insertSQL, values);
        }

        fs.rmSync(zipPath, { force: true });
        fs.rmSync(extractPath, { recursive: true, force: true });

        res.json({ message: `Table '${tableName}' created and data imported successfully.` });
        console.log(`Table '${tableName}' created and data imported successfully.`)
    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ error: error.message || 'Internal server error' });
    }
});

module.exports = router;
