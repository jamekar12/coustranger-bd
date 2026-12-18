// CouStranger.bd - server: matches two waiting strangers and relays messages.
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);
app.use(express.static('public'));

let waiting = null;          // the one person waiting for a partner
const partners = new Map();  // socket.id -> partner socket

function broadcast() {
  io.emit('stats', { online: io.sockets.sockets.size, chatting: partners.size });
}
app.get('/health', (req, res) => res.send('ok'));

function leave(socket) {
  if (waiting === socket) waiting = null;
  const other = partners.get(socket.id);
  if (other) {
    partners.delete(socket.id);
    partners.delete(other.id);
    other.emit('partner-left');
    broadcast();
  }
}

io.on('connection', (socket) => {
  broadcast();
  let lastMsg = 0;

  socket.on('find', () => {
    leave(socket);
    if (waiting && waiting.connected) {
      const other = waiting;
      waiting = null;
      partners.set(socket.id, other);
      partners.set(other.id, socket);
      socket.emit('matched');
      other.emit('matched');
      broadcast();
    } else {
      waiting = socket;
      socket.emit('searching');
    }
  });

  socket.on('message', (text) => {
    const other = partners.get(socket.id);
    const now = Date.now();
    if (!other || typeof text !== 'string' || now - lastMsg < 300) return;
    lastMsg = now;
    const clean = text.trim().slice(0, 500);
    if (clean) other.emit('message', clean);
  });

  socket.on('typing', (on) => {
    const other = partners.get(socket.id);
    if (other) other.emit('typing', !!on);
  });

  socket.on('leave', () => leave(socket));

  socket.on('disconnect', () => {
    leave(socket);
    broadcast();
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log('CouStranger.bd running on http://localhost:' + PORT));
