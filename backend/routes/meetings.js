import express from 'express';
import Meeting from '../models/Meeting.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const meetings = await Meeting.find()
      .populate('participantes', 'nome email')
      .populate('organizador', 'nome email');
    res.json(meetings);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar reuniões.', error: error.message });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const meeting = await Meeting.findById(req.params.id)
      .populate('participantes', 'nome email')
      .populate('organizador', 'nome email');
    if (!meeting) {
      return res.status(404).json({ message: 'Reunião não encontrada.' });
    }
    res.json(meeting);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar reunião.', error: error.message });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const meeting = new Meeting({
      ...req.body,
      organizador: req.userId
    });
    await meeting.save();
    res.status(201).json(meeting);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao criar reunião.', error: error.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const meeting = await Meeting.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(meeting);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao atualizar reunião.', error: error.message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    await Meeting.findByIdAndDelete(req.params.id);
    res.json({ message: 'Reunião deletada com sucesso.' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao deletar reunião.', error: error.message });
  }
});

export default router;
