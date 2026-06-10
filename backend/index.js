import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './db.js';
import ProductManager from './ProductManager.js';
import userRoutes from './routes/userRoutes.js';
import authMiddleware from './middlewares/authMiddleware.js';

dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT || 8080;
const manager = new ProductManager();

app.use(express.json());
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));

// Logging
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  next();
});

// Rutas de usuarios
app.use('/api/users', userRoutes);

// Rutas de productos (públicas)
app.get('/api/products', (req, res) => {
  res.json(manager.getProducts());
});

app.get('/api/products/:id', (req, res) => {
  const product = manager.getProductById(parseInt(req.params.id));
  if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
  res.json(product);
});

// Rutas de productos (protegidas con JWT)
app.post('/api/products', authMiddleware, (req, res) => {
  try {
    const { nombre, categoria, descripcion } = req.body;
    if (!nombre || !categoria || !descripcion)
      return res.status(400).json({ error: 'Faltan campos obligatorios' });
    res.status(201).json(manager.addProduct({ nombre, categoria, descripcion }));
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el producto' });
  }
});

app.put('/api/products/:id', authMiddleware, (req, res) => {
  const updated = manager.updateProduct(parseInt(req.params.id), req.body);
  if (!updated) return res.status(404).json({ error: 'Producto no encontrado' });
  res.json({ message: 'Producto actualizado', product: updated });
});

app.delete('/api/products/:id', authMiddleware, (req, res) => {
  const deleted = manager.deleteProductById(parseInt(req.params.id));
  if (!deleted) return res.status(404).json({ error: 'Producto no encontrado' });
  res.json({ message: 'Producto eliminado con éxito' });
});

app.listen(PORT, () => {
  console.log(`✅ Backend corriendo en http://localhost:${PORT}`);
});
