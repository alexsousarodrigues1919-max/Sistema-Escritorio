import mongoose from 'mongoose';

const scheduleSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: true
  },
  descricao: String,
  dataInicio: {
    type: Date,
    required: true
  },
  dataFim: {
    type: Date,
    required: true
  },
  tipo: {
    type: String,
    enum: ['reuniao', 'tarefa', 'evento'],
    default: 'tarefa'
  },
  participantes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  cliente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Client'
  },
  status: {
    type: String,
    enum: ['pendente', 'em_andamento', 'concluido', 'cancelado'],
    default: 'pendente'
  }
}, { timestamps: true });

export default mongoose.model('Schedule', scheduleSchema);
