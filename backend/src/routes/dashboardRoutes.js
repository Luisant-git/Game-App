const express = require('express');
const { getAdminDashboard } = require('../controllers/dashboardController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     DashboardStats:
 *       type: object
 *       properties:
 *         totalGames:
 *           type: integer
 *         totalProducts:
 *           type: integer
 *         totalUsers:
 *           type: integer
 *         totalPlayers:
 *           type: integer
 *         totalAdmins:
 *           type: integer
 */

/**
 * @swagger
 * /api/dashboard/admin:
 *   get:
 *     summary: Get admin dashboard statistics
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard statistics
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DashboardStats'
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/admin', authenticateToken, getAdminDashboard);

module.exports = router;