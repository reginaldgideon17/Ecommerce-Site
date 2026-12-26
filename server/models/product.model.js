import pool from "../config/db.js";

export async function getAllProducts() {
  const productSQL = `
        SELECT p.*, c.name AS category, c.slug AS category_slug
        FROM products p
        JOIN categories c ON c.id = p.category_id
        ORDER BY p.name`;
  const result = await pool.query(productSQL);
  return result.rows;
}

export async function getProductId(id) {
  const productIdSQL = `
    SELECT p.*, c.name AS category,c.slug AS category_slug
    FROM products p
    JOIN categories c ON c.id = p.category_id
    WHERE p.id =$1`;
  const results = await pool.query(productIdSQL, [id]);
  return results.rows[0];
}
