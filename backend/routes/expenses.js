import express from 'express';
import Expense from '../models/Expense.js';
import { auth, isDonoOrGerente } from '../middleware/auth.js';

const router = express.Router();

router.get('/', auth, isDonoOrGerente, async (req, res) => {
  try {
    const expenses = await Expense.find().populate('responsavel', 'nome email');
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar despesas.', error: error.message });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const expense = new Expense({
      ...req.body,
      responsavel: req.userId
    });
    await expense.save();
    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao criar despesa.', error: error.message });
  }
});

router.put('/:id', auth, isDonoOrGerente, async (req, res) => {
  try {
    const expense = await Expense.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(expense);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao atualizar despesa.', error: error.message });
  }
});

router.delete('/:id', auth, isDonoOrGerente, async (req, res) => {
  try {
    await Expense.findByIdAndDelete(req.params.id);
    res.json({ message: 'Despesa deletada com sucesso.' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao deletar despesa.', error: error.message });
  }
});

export default router;
