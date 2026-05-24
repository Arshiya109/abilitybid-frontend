import { io } from 'socket.io-client';
import { API_BASE } from '../config';

let socketInstance = null;

export const getSocket = () => {
  if (!socketInstance) {
    socketInstance = io(API_BASE, {
      transports: ['websocket', 'polling'],
      autoConnect: true
    });
  }
  return socketInstance;
};

export const ensureSocketConnected = () =>
  new Promise((resolve) => {
    const socket = getSocket();
    if (socket.connected) {
      resolve(socket);
      return;
    }
    const onConnect = () => {
      socket.off('connect_error', onError);
      resolve(socket);
    };
    const onError = () => {
      socket.off('connect', onConnect);
      resolve(socket);
    };
    socket.once('connect', onConnect);
    socket.once('connect_error', onError);
    if (!socket.connected) socket.connect();
  });

export const connectSocketForUser = (userId) => {
  const socket = getSocket();
  if (!socket.connected) socket.connect();
  if (userId) socket.emit('join-user', userId);
  return socket;
};

export const joinArtworkRoom = async (artworkId) => {
  if (!artworkId) return;
  const socket = await ensureSocketConnected();
  socket.emit('join-artwork', artworkId);
};

export const leaveArtworkRoom = (artworkId) => {
  if (!artworkId) return;
  getSocket().emit('leave-artwork', artworkId);
};
