const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // Em produção, substitua pela URL da sua Vercel
    methods: ["GET", "POST"]
  }
});

io.on('connection', (socket) => {
  console.log(`Usuário conectado: ${socket.id}`);

  socket.on('join_room', (data) => {
    socket.join(data);
    console.log(`Usuário ${socket.id} entrou no canal: ${data}`);
  });

  socket.on('send_message', (data) => {
    // Envia a mensagem para todos no canal específico
    io.to(data.room).emit('receive_message', data);
  });

  socket.on('disconnect', () => {
    console.log('Usuário desconectado', socket.id);
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});
