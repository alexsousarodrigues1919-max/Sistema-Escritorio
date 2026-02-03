import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: true
  },
  descricao: String,
  cliente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Client'
  },
  equipe: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  dataInicio: Date,
  dataEntrega: Date,
  status: {
    type: String,
    enum: ['planejamento', 'em_desenvolvimento', 'em_revisao', 'concluido', 'cancelado'],
    default: 'planejamento'
  },
  prioridade: {
    type: String,
    enum: ['baixa', 'media', 'alta', 'urgente'],
    default: 'media'
  },
  arquivos: [{
    nome: String,
    caminho: String,
    dataUpload: {
      type: Date,
      default: Date.now
    }
  }]
}, { timestamps: true });

export default mongoose.model('Project', projectSchema);
