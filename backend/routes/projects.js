import express from 'express';
import multer from 'multer';
import path from 'path';
import Project from '../models/Project.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

router.get('/', auth, async (req, res) => {
  try {
    const projects = await Project.find()
      .populate('cliente', 'nome')
      .populate('equipe', 'nome email');
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar projetos.', error: error.message });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('cliente', 'nome')
      .populate('equipe', 'nome email');
    if (!project) {
      return res.status(404).json({ message: 'Projeto não encontrado.' });
    }
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar projeto.', error: error.message });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const project = new Project(req.body);
    await project.save();
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao criar projeto.', error: error.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao atualizar projeto.', error: error.message });
  }
});

router.post('/:id/upload', auth, upload.single('arquivo'), async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Projeto não encontrado.' });
    }

    project.arquivos.push({
      nome: req.file.originalname,
      caminho: req.file.path
    });

    await project.save();
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao fazer upload.', error: error.message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: 'Projeto deletado com sucesso.' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao deletar projeto.', error: error.message });
  }
});

export default router;
