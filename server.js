const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// PostgreSQL Connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  },
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000
});

pool.on('error', (err) => {
  console.error('Erro no pool do PostgreSQL:', err);
});

pool.on('connect', () => {
  console.log('✅ PostgreSQL conectado com sucesso!');
});

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(express.static('public'));

// Store connected clients
const connectedClients = new Set();

// Routes Import
const authRoutes = require('./routes/auth');
const candidateRoutes = require('./routes/candidates');
const voteRoutes = require('./routes/votes');
const adminRoutes = require('./routes/admin');
const eleitorRoutes = require('./routes/eleitores');

// Make pool available globally
global.pool = pool;

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/candidates', candidateRoutes);
app.use('/api/votes', voteRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/eleitores', eleitorRoutes);

// Root route
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// Socket.io events
io.on('connection', (socket) => {
  console.log('Novo cliente conectado:', socket.id);
  connectedClients.add(socket.id);

  socket.emit('user-count', connectedClients.size);
  io.emit('users-connected', connectedClients.size);

  socket.on('disconnect', () => {
    console.log('Cliente desconectado:', socket.id);
    connectedClients.delete(socket.id);
    io.emit('users-connected', connectedClients.size);
  });

  socket.on('vote-submitted', (data) => {
    io.emit('vote-update', data);
  });

  socket.on('admin-request', (data) => {
    socket.emit('admin-data', data);
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

module.exports = { app, io, pool };
