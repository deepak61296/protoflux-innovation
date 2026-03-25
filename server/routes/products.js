import { Router } from 'express';
import multer from 'multer';
import cloudinary from '../cloudinary.js';
import pool from '../db.js';
import { verifyAdmin } from '../middleware/auth.js';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

// GET all products (public)
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM products ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET featured products only (public)
router.get('/featured', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM products WHERE is_featured = true ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single product (public)
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM products WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Product not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create product (admin only)
router.post('/', verifyAdmin, upload.single('image'), async (req, res) => {
  try {
    const { name, description, price, original_price, discount_percent, is_limited_offer, is_featured, is_sale, stock_left, category } = req.body;
    let image_url = null;
    let cloudinary_public_id = null;

    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'protozoa-products' },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        stream.end(req.file.buffer);
      });
      image_url = result.secure_url;
      cloudinary_public_id = result.public_id;
    }

    const dbResult = await pool.query(
      `INSERT INTO products (name, description, price, original_price, discount_percent, is_limited_offer, is_featured, image_url, cloudinary_public_id, category, is_sale, stock_left)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12) RETURNING *`,
      [name, description, price, original_price || null, discount_percent || 0, is_limited_offer === 'true', is_featured === 'true', image_url, cloudinary_public_id, category, is_sale === 'true', stock_left ? parseInt(stock_left) : null]
    );

    res.status(201).json(dbResult.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update product (admin only)
router.put('/:id', verifyAdmin, upload.single('image'), async (req, res) => {
  try {
    const { name, description, price, original_price, discount_percent, is_limited_offer, is_featured, is_sale, stock_left, category } = req.body;
    const existing = await pool.query('SELECT * FROM products WHERE id = $1', [req.params.id]);
    if (existing.rows.length === 0) return res.status(404).json({ error: 'Product not found' });

    let image_url = existing.rows[0].image_url;
    let cloudinary_public_id = existing.rows[0].cloudinary_public_id;

    if (req.file) {
      // Delete old image from Cloudinary
      if (cloudinary_public_id) {
        await cloudinary.uploader.destroy(cloudinary_public_id);
      }
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'protozoa-products' },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        stream.end(req.file.buffer);
      });
      image_url = result.secure_url;
      cloudinary_public_id = result.public_id;
    }

    const dbResult = await pool.query(
      `UPDATE products SET name=$1, description=$2, price=$3, original_price=$4, discount_percent=$5, is_limited_offer=$6, is_featured=$7, image_url=$8, cloudinary_public_id=$9, category=$10, is_sale=$11, stock_left=$12, updated_at=NOW()
       WHERE id=$13 RETURNING *`,
      [name, description, price, original_price || null, discount_percent || 0, is_limited_offer === 'true', is_featured === 'true', image_url, cloudinary_public_id, category, is_sale === 'true', stock_left ? parseInt(stock_left) : null, req.params.id]
    );

    res.json(dbResult.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE product (admin only)
router.delete('/:id', verifyAdmin, async (req, res) => {
  try {
    const existing = await pool.query('SELECT * FROM products WHERE id = $1', [req.params.id]);
    if (existing.rows.length === 0) return res.status(404).json({ error: 'Product not found' });

    // Delete image from Cloudinary
    if (existing.rows[0].cloudinary_public_id) {
      await cloudinary.uploader.destroy(existing.rows[0].cloudinary_public_id);
    }

    await pool.query('DELETE FROM products WHERE id = $1', [req.params.id]);
    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
