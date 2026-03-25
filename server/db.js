import pg from 'pg';
const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
  max: 5,
  connectionTimeoutMillis: 10000,
  idleTimeoutMillis: 30000,
});

export async function initDB() {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        price DECIMAL(10,2) NOT NULL,
        original_price DECIMAL(10,2),
        discount_percent INT DEFAULT 0,
        is_limited_offer BOOLEAN DEFAULT false,
        is_featured BOOLEAN DEFAULT false,
        image_url TEXT,
        cloudinary_public_id TEXT,
        category VARCHAR(100),
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS settings (
        key VARCHAR(100) PRIMARY KEY,
        value TEXT NOT NULL
      );
    `);
    
    // Add new columns to existing tables safely
    await client.query(`
      ALTER TABLE products ADD COLUMN IF NOT EXISTS is_featured BOOLEAN DEFAULT false;
      ALTER TABLE products ADD COLUMN IF NOT EXISTS original_price DECIMAL(10,2);
      ALTER TABLE products ADD COLUMN IF NOT EXISTS is_sale BOOLEAN DEFAULT false;
      ALTER TABLE products ADD COLUMN IF NOT EXISTS stock_left INT DEFAULT NULL;
      ALTER TABLE products ADD COLUMN IF NOT EXISTS stock_label TEXT DEFAULT NULL;
    `);
    console.log('✅ Database initialized - products table ready');
  } catch (err) {
    console.error('❌ Database initialization error:', err.message);
  } finally {
    client.release();
  }
}

export default pool;
