import express from 'express';
import Client from '../models/Client.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const clients = await Client.find().populate('responsavel', 'nome email');
    res.json(clients);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar clientes.', error: error.message });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const client = await Client.findById(req.params.id).populate('responsavel', 'nome email');
    if (!client) {
      return res.status(404).json({ message: 'Cliente não encontrado.' });
    }
    res.json(client);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar cliente.', error: error.message });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const client = new Client(req.body);
    await client.save();
    res.status(201).json(client);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao criar cliente.', error: error.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const client = await Client.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(client);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao atualizar cliente.', error: error.message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    await Client.findByIdAndDelete(req.params.id);
    res.json({ message: 'Cliente deletado com sucesso.' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao deletar cliente.', error: error.message });
  }
});

export default router;
