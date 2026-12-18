const fs = require('fs');
const path = require('path');
const bcrypt = require('bcrypt');
const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(process.cwd(), '.env.test') });

module.exports = async function resetTestDb() {
  const dbName = process.env.DB_NAME;

  if (dbName !== 'school_feedback_test') {
    throw new Error(
      `Refusing to reset database "${dbName}". DB_NAME must be "school_feedback_test".`
    );
  }

  const schemaPath = path.resolve(process.cwd(), 'db/schema.sql');
  const schemaSql = fs.readFileSync(schemaPath, 'utf8');

  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: dbName,
    multipleStatements: true,
  });

  try {
    await connection.query('SET FOREIGN_KEY_CHECKS = 0;');
    await connection.query(schemaSql);
    await connection.query('SET FOREIGN_KEY_CHECKS = 1;');

    const studentHash = await bcrypt.hash('TestPass123!', 10);
    const adminHash = await bcrypt.hash('AdminPass123!', 10);

    await connection.execute(
      `INSERT INTO users (id, name, email, password, role)
       VALUES
         (1, 'Test Student One', 'student1@test.local', ?, 'student'),
         (2, 'Test Student Two', 'student2@test.local', ?, 'student'),
         (3, 'Test Admin', 'admin@test.local', ?, 'admin')`,
      [studentHash, studentHash, adminHash]
    );

    await connection.execute(
      `INSERT INTO tickets (
         id, user_id, tracking_code, category, title, location, description, status, admin_remarks
       )
       VALUES (
         7,
         1,
         'TCK-TEST-0007',
         'Facilities',
         'Seeded Library Ticket',
         'Main Library',
         'Seeded ticket owned by user 1 for cross-account isolation tests.',
         'Submitted',
         NULL
       )`
    );
  } finally {
    await connection.end();
  }
};