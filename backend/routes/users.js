import express from 'express';
import User from '../models/User.js';
import { auth, isDonoOrGerente } from '../middleware/auth.js';

const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const users = await User.find().select('-senha');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar usuários.', error: error.message });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-senha');
    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado.' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar usuário.', error: error.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const { nome, email, cargo, telefone, equipe, avatar } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { nome, email, cargo, telefone, equipe, avatar },
      { new: true }
    ).select('-senha');
    
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao atualizar usuário.', error: error.message });
  }
});

router.delete('/:id', auth, isDonoOrGerente, async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, { ativo: false });
    res.json({ message: 'Usuário desativado com sucesso.' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao desativar usuário.', error: error.message });
  }
});

export default router;
