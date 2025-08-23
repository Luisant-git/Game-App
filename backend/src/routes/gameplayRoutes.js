const express = require('express');
const {
  getAvailableProducts,
  registerForProduct,
  getPlayerRegistrations,
  startGameSession,
  endGameSession
} = require('../controllers/gameplayController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     PlayerRegistration:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         playerId:
 *           type: integer
 *         productId:
 *           type: integer
 *         createdAt:
 *           type: string
 *           format: date-time
 *         product:
 *           $ref: '#/components/schemas/Product'
 *     GameSession:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         playerId:
 *           type: integer
 *         productId:
 *           type: integer
 *         score:
 *           type: integer
 *         completed:
 *           type: boolean
 *         startedAt:
 *           type: string
 *           format: date-time
 *         endedAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /api/gameplay/products:
 *   get:
 *     summary: Get available products for registration
 *     tags: [Gameplay]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of available products
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 */
router.get('/products', authenticateToken, getAvailableProducts);

/**
 * @swagger
 * /api/gameplay/register:
 *   post:
 *     summary: Register for a product
 *     tags: [Gameplay]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               productId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Registration successful
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PlayerRegistration'
 *       400:
 *         description: Registration period ended or already registered
 */
router.post('/register', authenticateToken, registerForProduct);

/**
 * @swagger
 * /api/gameplay/registrations:
 *   get:
 *     summary: Get player registrations
 *     tags: [Gameplay]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Player registrations
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/PlayerRegistration'
 */
router.get('/registrations', authenticateToken, getPlayerRegistrations);

/**
 * @swagger
 * /api/gameplay/start:
 *   post:
 *     summary: Start a game session
 *     tags: [Gameplay]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               productId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Game session started
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GameSession'
 */
router.post('/start', authenticateToken, startGameSession);

/**
 * @swagger
 * /api/gameplay/end:
 *   post:
 *     summary: End a game session
 *     tags: [Gameplay]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               sessionId:
 *                 type: integer
 *               score:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Game session ended
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GameSession'
 */
router.post('/end', authenticateToken, endGameSession);

module.exports = router;