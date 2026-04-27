import { createConnection } from 'mysql2';

// Create the connection object
const connection = createConnection({
  host: 'localhost',      
  user: 'root',           
  password: '', 
  database: 'nodejs2026_db' 
});

// Connect to the database
connection.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err.stack);
    return;
  }
  console.log('Connected to MySQL as ID ' + connection.threadId);
});

export default connection;
