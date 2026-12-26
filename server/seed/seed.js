import pool from "../config/db.js";

import { products, categories } from "../../src/data/products.js";

async function seed() {
  for (const c of categories) {
    await pool.query(
      `INSERT INTO categories (name, slug, caption, image)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (name) DO NOTHING`,
      [c.name, c.slug, c.caption, c.image],
    );
    console.log("Added category:", c.name);
  }
  const { rows } = await pool.query("SELECT id, name FROM categories");
  const categoryIds = {};
  for (const row of rows) {
    categoryIds[row.name] = row.id;
  }
  for (const p of products) {
    await pool.query(
      `INSERT INTO products
       (id, name, brand, category_id, color, price, old_price,
        rating, reviews, badge, image, description)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
     ON CONFLICT (id) DO NOTHING`,
      [
        p.id,
        p.name,
        p.brand,
        categoryIds[p.category],
        p.color,
        p.price,
        p.oldPrice ?? null,
        p.rating,
        p.reviews,
        p.badge || null,
        p.image,
        p.description,
      ],
    );
    console.log("Added product:", p.name);
  }
  await pool.end();
}

seed();
