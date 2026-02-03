import mongoose from 'mongoose';

const clientSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: true
  },
  email: String,
  telefone: String,
  empresa: String,
  endereco: String,
  observacoes: String,
  responsavel: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, { timestamps: true });

export default mongoose.model('Client', clientSchema);
