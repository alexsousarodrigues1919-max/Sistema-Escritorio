import express from 'express';
import Salary from '../models/Salary.js';
import { auth, isDonoOrGerente } from '../middleware/auth.js';

const router = express.Router();

router.get('/', auth, isDonoOrGerente, async (req, res) => {
  try {
    const salaries = await Salary.find().populate('profissional', 'nome email');
    res.json(salaries);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar salários.', error: error.message });
  }
});

router.get('/meu', auth, async (req, res) => {
  try {
    const salaries = await Salary.find({ profissional: req.userId });
    res.json(salaries);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar salários.', error: error.message });
  }
});

router.post('/', auth, isDonoOrGerente, async (req, res) => {
  try {
    const { profissional, salarioBase, bonificacoes, descontos, mesReferencia } = req.body;
    const salarioLiquido = salarioBase + (bonificacoes || 0) - (descontos || 0);
    
    const salary = new Salary({
      profissional,
      salarioBase,
      bonificacoes,
      descontos,
      salarioLiquido,
      mesReferencia
    });
    
    await salary.save();
    res.status(201).json(salary);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao criar salário.', error: error.message });
  }
});

router.put('/:id', auth, isDonoOrGerente, async (req, res) => {
  try {
    const salary = await Salary.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(salary);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao atualizar salário.', error: error.message });
  }
});

export default router;
