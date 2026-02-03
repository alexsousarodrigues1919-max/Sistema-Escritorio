import mongoose from 'mongoose';

const expenseSchema = new mongoose.Schema({
  descricao: {
    type: String,
    required: true
  },
  valor: {
    type: Number,
    required: true
  },
  categoria: {
    type: String,
    enum: ['escritorio', 'equipamento', 'software', 'marketing', 'outros'],
    required: true
  },
  data: {
    type: Date,
    default: Date.now
  },
  responsavel: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  status: {
    type: String,
    enum: ['pendente', 'aprovado', 'rejeitado'],
    default: 'pendente'
  }
}, { timestamps: true });

export default mongoose.model('Expense', expenseSchema);
