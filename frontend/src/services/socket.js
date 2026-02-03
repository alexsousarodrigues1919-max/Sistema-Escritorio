import { io } from 'socket.io-client';

let socket = null;

export const initSocket = (userId) => {
  if (!socket) {
    socket = io('http://localhost:5000');
    socket.emit('join', userId);
  }
  return socket;
};

export const joinEquipe = (equipe) => {
  if (socket) {
    socket.emit('joinEquipe', equipe);
  }
};

export const sendMessage = (data) => {
  if (socket) {
    socket.emit('sendMessage', data);
  }
};

export const onNewMessage = (callback) => {
  if (socket) {
    socket.on('newMessage', callback);
  }
};

export const emitTyping = (data) => {
  if (socket) {
    socket.emit('typing', data);
  }
};

export const onUserTyping = (callback) => {
  if (socket) {
    socket.on('userTyping', callback);
  }
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

export default socket;
