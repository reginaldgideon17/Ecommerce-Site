import pool from "../config/db.js";

export async function getAllCategories() {
  const categorySQL = `
    SELECT * FROM categories ORDER BY name
    `;
  const result = await pool.query(categorySQL);
  return result.rows;
}
