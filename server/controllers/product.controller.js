import { getAllProducts, getProductId } from "../models/product.model.js";

export async function getProducts(req, res) {
  try {
    const products = await getAllProducts();
    return res.status(200).json(products);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}
export async function getProduct(req, res) {
  try {
    const product = await getProductId(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    return res.status(200).json(product);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}
