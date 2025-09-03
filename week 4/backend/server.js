const express = require('express');
const cors = require('cors');
const mysql = require('mysql');

const therapistRoutes = require('./routes/therapistRoutes');
const clientRoutes = require('./routes/clientRoutes');
const sessionRoutes = require('./routes/sessionRoutes');

const app = express();

app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
    host: "webcourse.cs.nuim.ie",
    user: "u230733",
    password: "ahS5OghooGeighae",
    database: "cs230_u230733"
});

pool.query("SELECT 1 + 1 AS solution", (err, results) => {
    if (err) {
        console.error("Error testing the database connection:", err);
    } else {
        console.log("Database connection test successful:", results[0].solution);
    }
});

app.use('/api/therapists', therapistRoutes(pool));
app.use('/api/clients', clientRoutes(pool));
app.use('/api/sessions', sessionRoutes(pool));

app.listen(3001, () => {
    console.log("Server running on port 3001");
});