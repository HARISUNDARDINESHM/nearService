const mysql = require('mysql2/promise');
require('dotenv').config({ path: './backend/.env' }); // Adjusted for running from root

async function migrate() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'nearservice'
    });

    try {
        console.log('Connected to database. Checking schema...');

        // Add requested_date if not exists
        try {
            await connection.execute(`
                ALTER TABLE service_request 
                ADD COLUMN requested_date DATE NULL
            `);
            console.log('Added column: requested_date');
        } catch (e) {
            if (e.code === 'ER_DUP_FIELDNAME') console.log('Column requested_date already exists');
            else throw e;
        }

        // Add rejection_reason if not exists
        try {
            await connection.execute(`
                ALTER TABLE service_request 
                ADD COLUMN rejection_reason TEXT NULL
            `);
            console.log('Added column: rejection_reason');
        } catch (e) {
            if (e.code === 'ER_DUP_FIELDNAME') console.log('Column rejection_reason already exists');
            else throw e;
        }

        console.log('Schema update complete.');
    } catch (error) {
        console.error('Migration failed:', error);
    } finally {
        await connection.end();
    }
}

migrate();
