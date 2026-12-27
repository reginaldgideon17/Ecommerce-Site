import express from "express";
import cors from "cors";
import healthRoutes from "./routes/healthRoutes.js";
import productRoutes from "./routes/product.route.js";
import categoryRoutes from "./routes/category.route.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";
import authRoute from './routes/auth.route.js'
const app = express();

const PORT = 5000;
app.use(cors());
app.use(express.json());

// import pool from './config/db.js';
// import { products } from '../src/data/products.js';

app.use("/api/health", healthRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use('/api/auth/register', authRoute)
app.use(notFound);
app.use(errorHandler);
app.listen(PORT, () => {
  console.log("Server is running on port 5000");
});
