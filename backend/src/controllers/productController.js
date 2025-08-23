const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const createProduct = async (req, res) => {
  try {
    const { gameId, image, registerStart, registerEnd, gameStart, gameEnd } = req.body;
    
    const product = await prisma.product.create({
      data: {
        gameId: parseInt(gameId),
        image,
        registerStart: new Date(registerStart),
        registerEnd: new Date(registerEnd),
        gameStart: new Date(gameStart),
        gameEnd: new Date(gameEnd)
      },
      include: { game: true }
    });
    
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getProducts = async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      include: { game: true }
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await prisma.product.findUnique({
      where: { id: parseInt(id) },
      include: { game: true }
    });
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createProduct, getProducts, getProductById };