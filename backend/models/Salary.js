import mongoose from 'mongoose';

const salarySchema = new mongoose.Schema({
  profissional: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  salarioBase: {
    type: Number,
    required: true
  },
  bonificacoes: Number,
  descontos: Number,
  salarioLiquido: Number,
  mesReferencia: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['pendente', 'pago'],
    default: 'pendente'
  },
  dataPagamento: Date
}, { timestamps: true });

export default mongoose.model('Salary', salarySchema);
