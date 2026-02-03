import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const { nome, email, senha, papel, equipe, cargo } = req.body;

    const usuarioExiste = await User.findOne({ email });
    if (usuarioExiste) {
      return res.status(400).json({ message: 'Email já cadastrado.' });
    }

    const user = new User({
      nome,
      email,
      senha,
      papel,
      equipe,
      cargo
    });

    await user.save();

    const token = jwt.sign(
      { id: user._id, papel: user.papel },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      token,
      user: {
        id: user._id,
        nome: user.nome,
        email: user.email,
        papel: user.papel,
        equipe: user.equipe
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao registrar usuário.', error: error.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, senha } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Credenciais inválidas.' });
    }

    const senhaValida = await user.compararSenha(senha);
    if (!senhaValida) {
      return res.status(401).json({ message: 'Credenciais inválidas.' });
    }

    if (!user.ativo) {
      return res.status(403).json({ message: 'Usuário inativo.' });
    }

    const token = jwt.sign(
      { id: user._id, papel: user.papel },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: {
        id: user._id,
        nome: user.nome,
        email: user.email,
        papel: user.papel,
        equipe: user.equipe,
        avatar: user.avatar
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao fazer login.', error: error.message });
  }
});

export default router;
