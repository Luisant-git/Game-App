const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const getAvailableProducts = async (req, res) => {
  try {
    const now = new Date();
    const products = await prisma.product.findMany({
      where: {
        registerStart: { lte: now },
        registerEnd: { gte: now }
      },
      include: { game: true }
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const registerForProduct = async (req, res) => {
  try {
    const { productId } = req.body;
    const playerId = req.user.playerId;
    const now = new Date();

    const product = await prisma.product.findUnique({
      where: { id: parseInt(productId) }
    });

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    if (now < product.registerStart || now > product.registerEnd) {
      return res.status(400).json({ error: 'Registration period has ended' });
    }

    const registration = await prisma.playerRegistration.create({
      data: {
        playerId,
        productId: parseInt(productId)
      },
      include: { product: { include: { game: true } } }
    });

    res.status(201).json(registration);
  } catch (error) {
    if (error.code === 'P2002') {
      return res.status(400).json({ error: 'Already registered for this product' });
    }
    res.status(500).json({ error: error.message });
  }
};

const getPlayerRegistrations = async (req, res) => {
  try {
    const playerId = req.user.playerId;
    const registrations = await prisma.playerRegistration.findMany({
      where: { playerId },
      include: { product: { include: { game: true } } }
    });
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const startGameSession = async (req, res) => {
  try {
    const { productId } = req.body;
    const playerId = req.user.playerId;
    const now = new Date();

    const product = await prisma.product.findUnique({
      where: { id: parseInt(productId) }
    });

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    if (now < product.gameStart || now > product.gameEnd) {
      return res.status(400).json({ error: 'Game is not active' });
    }

    const registration = await prisma.playerRegistration.findUnique({
      where: {
        playerId_productId: {
          playerId,
          productId: parseInt(productId)
        }
      }
    });

    if (!registration) {
      return res.status(400).json({ error: 'Not registered for this product' });
    }

    const gameSession = await prisma.gameSession.create({
      data: {
        playerId,
        productId: parseInt(productId)
      },
      include: { product: { include: { game: true } } }
    });

    res.status(201).json(gameSession);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const endGameSession = async (req, res) => {
  try {
    const { sessionId, score } = req.body;
    const playerId = req.user.playerId;

    const gameSession = await prisma.gameSession.update({
      where: {
        id: parseInt(sessionId),
        playerId
      },
      data: {
        score: parseInt(score),
        completed: true,
        endedAt: new Date()
      },
      include: { product: { include: { game: true } } }
    });

    res.json(gameSession);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAvailableProducts,
  registerForProduct,
  getPlayerRegistrations,
  startGameSession,
  endGameSession
};