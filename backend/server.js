const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'tripmaker'
});



db.connect(err => {
    if (err) throw err;
    console.log('MySQL Connected');
});

app.get('/api/cities', (req, res) => {
    db.query('SELECT * FROM cities', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// Get places by city
app.get('/api/places/:cityId', (req, res) => {
    const cityId = req.params.cityId;
    db.query(
        `SELECT p.*, t.transport_mode, t.description AS transport_description 
         FROM places p 
         LEFT JOIN transport_options t ON p.id = t.place_id 
         WHERE p.city_id = ?`,
        [cityId],
        (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(results);
        }
    );
});



app.listen(5000, () => console.log('Server running on port 5000'));