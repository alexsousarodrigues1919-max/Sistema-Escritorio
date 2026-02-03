import Message from '../models/Message.js';

export const setupSocketHandlers = (io) => {
  io.on('connection', (socket) => {
    console.log('Novo usuário conectado:', socket.id);

    socket.on('join', (userId) => {
      socket.join(userId);
      console.log(`Usuário ${userId} entrou na sala`);
    });

    socket.on('joinEquipe', (equipe) => {
      socket.join(`equipe-${equipe}`);
      console.log(`Usuário entrou na equipe ${equipe}`);
    });

    socket.on('sendMessage', async (data) => {
      try {
        const message = new Message(data);
        await message.save();
        await message.populate('remetente', 'nome avatar');

        if (data.tipo === 'individual' && data.destinatario) {
          io.to(data.destinatario).emit('newMessage', message);
          io.to(data.remetente).emit('newMessage', message);
        } else if (data.tipo === 'equipe' && data.equipe) {
          io.to(`equipe-${data.equipe}`).emit('newMessage', message);
        } else if (data.tipo === 'geral') {
          io.emit('newMessage', message);
        }
      } catch (error) {
        console.error('Erro ao enviar mensagem:', error);
        socket.emit('messageError', { error: error.message });
      }
    });

    socket.on('typing', (data) => {
      if (data.tipo === 'individual') {
        socket.to(data.destinatario).emit('userTyping', data);
      } else if (data.tipo === 'equipe') {
        socket.to(`equipe-${data.equipe}`).emit('userTyping', data);
      }
    });

    socket.on('disconnect', () => {
      console.log('Usuário desconectado:', socket.id);
    });
  });
};
