import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  remetente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  destinatario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  equipe: String,
  mensagem: {
    type: String,
    required: true
  },
  tipo: {
    type: String,
    enum: ['individual', 'equipe', 'geral'],
    default: 'individual'
  },
  lida: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

export default mongoose.model('Message', messageSchema);
