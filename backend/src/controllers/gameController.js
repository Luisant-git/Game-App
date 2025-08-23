const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const createGame = async (req, res) => {
  try {
    const { name, type, image } = req.body;
    
    const game = await prisma.game.create({
      data: { name, type, image }
    });
    
    res.status(201).json(game);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getGames = async (req, res) => {
  try {
    const games = await prisma.game.findMany({
      include: { products: true }
    });
    res.json(games);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getGameById = async (req, res) => {
  try {
    const { id } = req.params;
    const game = await prisma.game.findUnique({
      where: { id: parseInt(id) },
      include: { products: true }
    });
    
    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }
    
    res.json(game);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createGame, getGames, getGameById };