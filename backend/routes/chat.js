import express from 'express';
import Message from '../models/Message.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

router.get('/individual/:userId', auth, async (req, res) => {
  try {
    const messages = await Message.find({
      tipo: 'individual',
      $or: [
        { remetente: req.userId, destinatario: req.params.userId },
        { remetente: req.params.userId, destinatario: req.userId }
      ]
    }).populate('remetente', 'nome avatar').populate('destinatario', 'nome avatar').sort({ createdAt: 1 });
    
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar mensagens.', error: error.message });
  }
});

router.get('/equipe/:equipe', auth, async (req, res) => {
  try {
    const messages = await Message.find({
      tipo: 'equipe',
      equipe: req.params.equipe
    }).populate('remetente', 'nome avatar').sort({ createdAt: 1 });
    
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar mensagens da equipe.', error: error.message });
  }
});

router.get('/geral', auth, async (req, res) => {
  try {
    const messages = await Message.find({
      tipo: 'geral'
    }).populate('remetente', 'nome avatar').sort({ createdAt: 1 });
    
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar mensagens gerais.', error: error.message });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const message = new Message({
      ...req.body,
      remetente: req.userId
    });
    await message.save();
    await message.populate('remetente', 'nome avatar');
    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao enviar mensagem.', error: error.message });
  }
});

router.put('/:id/lida', auth, async (req, res) => {
  try {
    const message = await Message.findByIdAndUpdate(
      req.params.id,
      { lida: true },
      { new: true }
    );
    res.json(message);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao marcar mensagem como lida.', error: error.message });
  }
});

export default router;
