import mongoose from 'mongoose';

const meetingSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: true
  },
  descricao: String,
  dataReuniao: {
    type: Date,
    required: true
  },
  duracao: Number,
  participantes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }],
  organizador: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  link: String,
  ata: String,
  status: {
    type: String,
    enum: ['agendada', 'em_andamento', 'concluida', 'cancelada'],
    default: 'agendada'
  }
}, { timestamps: true });

export default mongoose.model('Meeting', meetingSchema);
