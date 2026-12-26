import { getAllCategories } from "../models/catergory.model.js";

export async function getCategories(req, res) {
  try {
    const catergories = await getAllCategories();
    return res.json(catergories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
