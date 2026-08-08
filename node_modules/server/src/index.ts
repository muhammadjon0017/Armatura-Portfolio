import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Pool } from 'pg';

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// PostgreSQL pool (backend-ready)
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const ensureDb = async (
  res: express.Response,
  run: (client: any) => Promise<void>,
) => {
  try {
    const client = await pool.connect();
    await run(client);
    client.release();
  } catch (err) {
    console.error('DB error:', err);
    res.status(503).json({ error: 'Database unavailable' });
  }
};

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'namangan-steel-api' });
});

// Products
app.get('/api/products', (req, res) => {
  ensureDb(res, async (client) => {
    const { rows } = await client.query('SELECT * FROM products ORDER BY diameter');
    res.json(rows);
  });
});

app.put('/api/products/:id', (req, res) => {
  ensureDb(res, async (client) => {
    const { diameter, weight_per_meter, price_kg, available } = req.body;
    const { rows } = await client.query(
      `UPDATE products
       SET diameter = COALESCE($1, diameter),
           weight_per_meter = COALESCE($2, weight_per_meter),
           price_kg = COALESCE($3, price_kg),
           available = COALESCE($4, available)
       WHERE id = $5 RETURNING *`,
      [diameter, weight_per_meter, price_kg, available, req.params.id],
    );
    res.json(rows[0]);
  });
});

// Orders
app.get('/api/orders', (req, res) => {
  ensureDb(res, async (client) => {
    const { status } = req.query;
    const query = status
      ? 'SELECT * FROM orders WHERE status = $1 ORDER BY created_at DESC'
      : 'SELECT * FROM orders ORDER BY created_at DESC';
    const params = status ? [status] : [];
    const { rows } = await client.query(query, params);
    res.json(rows);
  });
});

app.post('/api/orders', (req, res) => {
  ensureDb(res, async (client) => {
    const {
      customer_name,
      phone,
      region_id,
      product_id,
      quantity,
      unit,
      total_price,
    } = req.body;

    const { rows } = await client.query(
      `INSERT INTO orders
        (customer_name, phone, region_id, product_id, quantity, unit, total_price, status)
       VALUES ($1,$2,$3,$4,$5,$6,$7,'new')
       RETURNING *`,
      [customer_name, phone, region_id, product_id, quantity, unit, total_price],
    );
    res.status(201).json(rows[0]);
  });
});

app.patch('/api/orders/:id/status', (req, res) => {
  ensureDb(res, async (client) => {
    const { status } = req.body;
    const { rows } = await client.query(
      'UPDATE orders SET status = $1 WHERE id = $2 RETURNING *',
      [status, req.params.id],
    );
    res.json(rows[0]);
  });
});

// Regions
app.get('/api/regions', (req, res) => {
  ensureDb(res, async (client) => {
    const { rows } = await client.query('SELECT * FROM regions ORDER BY id');
    res.json(rows);
  });
});

// Reviews
app.get('/api/reviews', (req, res) => {
  ensureDb(res, async (client) => {
    const { rows } = await client.query(
      'SELECT * FROM reviews WHERE visible = TRUE ORDER BY id',
    );
    res.json(rows);
  });
});

// Company stats
app.get('/api/stats', (req, res) => {
  ensureDb(res, async (client) => {
    const { rows } = await client.query('SELECT * FROM company_stats WHERE id = 1');
    res.json(rows[0]);
  });
});

app.listen(port, () => {
  console.log(`NAMANGAN STEEL API running on http://localhost:${port}`);
});
