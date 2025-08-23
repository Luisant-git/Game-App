const express = require("express");
const cors = require("cors");
const path = require("path");
const adminRoutes = require("./routes/adminRoutes");
const playerRoutes = require("./routes/playerRoutes");
const gameRoutes = require("./routes/gameRoutes");
const productRoutes = require("./routes/productRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const gameplayRoutes = require("./routes/gameplayRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const { swaggerUi, specs } = require('./config/swagger');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));
app.use("/api/admin", adminRoutes);
app.use("/api/player", playerRoutes);
app.use("/api/games", gameRoutes);
app.use("/api/products", productRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/gameplay", gameplayRoutes);
app.use("/api/dashboard", dashboardRoutes);

module.exports = app;
