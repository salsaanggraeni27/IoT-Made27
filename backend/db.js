import mysql from 'mysql2/promise';

export const db = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',       // sesuaikan dengan password MySQL kamu
    database: 'sensor_db'
});

console.log('✅ Connected to MySQL database sensor_db');
