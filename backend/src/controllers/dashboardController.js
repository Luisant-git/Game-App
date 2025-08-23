const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const getAdminDashboard = async (req, res) => {
  try {
    const [gamesCount, productsCount, playersCount, adminsCount] = await Promise.all([
      prisma.game.count(),
      prisma.product.count(),
      prisma.player.count(),
      prisma.admin.count()
    ]);

    const totalUsers = playersCount + adminsCount;

    res.json({
      totalGames: gamesCount,
      totalProducts: productsCount,
      totalUsers: totalUsers,
      totalPlayers: playersCount,
      totalAdmins: adminsCount
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getAdminDashboard };