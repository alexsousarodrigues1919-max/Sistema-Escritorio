import express from 'express';
import Schedule from '../models/Schedule.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const schedules = await Schedule.find()
      .populate('participantes', 'nome email')
      .populate('cliente', 'nome');
    res.json(schedules);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar agendamentos.', error: error.message });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const schedule = await Schedule.findById(req.params.id)
      .populate('participantes', 'nome email')
      .populate('cliente', 'nome');
    if (!schedule) {
      return res.status(404).json({ message: 'Agendamento não encontrado.' });
    }
    res.json(schedule);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar agendamento.', error: error.message });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const schedule = new Schedule(req.body);
    await schedule.save();
    res.status(201).json(schedule);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao criar agendamento.', error: error.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const schedule = await Schedule.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(schedule);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao atualizar agendamento.', error: error.message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    await Schedule.findByIdAndDelete(req.params.id);
    res.json({ message: 'Agendamento deletado com sucesso.' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao deletar agendamento.', error: error.message });
  }
});

export default router;
