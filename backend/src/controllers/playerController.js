const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
const { game } = require('../config/prisma');

const prisma = new PrismaClient();

const register = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    const existingPlayer = await prisma.player.findFirst({
      where: {
        OR: [
          { email },
          { phone }
        ]
      }
    });

    if (existingPlayer) {
      const field = existingPlayer.email === email ? 'email' : 'phone';
      return res.status(400).json({ error: `Player with this ${field} already exists` });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const player = await prisma.player.create({
      data: {
        name,
        email,
        phone,
        password: hashedPassword
      }
    });

    const token = jwt.sign(
      { playerId: player.id, email: player.email, type: 'player' },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.status(201).json({
      message: 'Player registered successfully',
      token,
      player: { id: player.id, name: player.name, email: player.email }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const player = await prisma.player.findFirst({
      where: { email }
    });

    if (!player) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isValidPassword = await bcrypt.compare(password, player.password);

    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { playerId: player.id, email: player.email, type: 'player' },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Login successful',
      token,
      player: { id: player.id, name: player.name, email: player.email }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const playerProfile = async (req, res) => {
  try {
    const playerId = req.user.playerId;

    const player = await prisma.player.findUnique({
      where: { id: playerId },
      include: {
        registrations: {
          include: {
            product: {
              include: {
                game: true
              }
            }
          }
        },
        gameSessions: {
          include: {
            product: {
              include: {
                game: true
              }
            }
          }
        }
      }
    });

    if (!player) {
      return res.status(404).json({ error: 'Player not found' });
    }

    res.json({ player });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { register, login, playerProfile };