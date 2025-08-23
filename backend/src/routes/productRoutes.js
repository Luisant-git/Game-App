const express = require('express');
const { createProduct, getProducts, getProductById } = require('../controllers/productController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         gameId:
 *           type: integer
 *         image:
 *           type: string
 *         registerStart:
 *           type: string
 *           format: date-time
 *         registerEnd:
 *           type: string
 *           format: date-time
 *         gameStart:
 *           type: string
 *           format: date-time
 *         gameEnd:
 *           type: string
 *           format: date-time
 *         createdAt:
 *           type: string
 *           format: date-time
 *         game:
 *           $ref: '#/components/schemas/Game'
 *     ProductCreate:
 *       type: object
 *       required:
 *         - gameId
 *         - registerStart
 *         - registerEnd
 *         - gameStart
 *         - gameEnd
 *       properties:
 *         gameId:
 *           type: integer
 *         image:
 *           type: string
 *         registerStart:
 *           type: string
 *           format: date-time
 *         registerEnd:
 *           type: string
 *           format: date-time
 *         gameStart:
 *           type: string
 *           format: date-time
 *         gameEnd:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Create a new product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductCreate'
 *     responses:
 *       201:
 *         description: Product created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 *   get:
 *     summary: Get all products
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of products
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 *       401:
 *         description: Unauthorized
 */
router.post('/', authenticateToken, createProduct);
router.get('/', authenticateToken, getProducts);

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Get product by ID
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Product details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: Product not found
 *       401:
 *         description: Unauthorized
 */
router.get('/:id', authenticateToken, getProductById);

module.exports = router;