import express from 'express';
import Attendance from '../models/Attendance.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const attendances = await Attendance.find()
      .populate('profissional', 'nome email')
      .populate('cliente', 'nome');
    res.json(attendances);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar atendimentos.', error: error.message });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const attendance = new Attendance(req.body);
    await attendance.save();
    res.status(201).json(attendance);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao criar atendimento.', error: error.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const attendance = await Attendance.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao atualizar atendimento.', error: error.message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    await Attendance.findByIdAndDelete(req.params.id);
    res.json({ message: 'Atendimento deletado com sucesso.' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao deletar atendimento.', error: error.message });
  }
});

export default router;
