import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema({
  profissional: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  cliente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Client',
    required: true
  },
  dataAtendimento: {
    type: Date,
    required: true
  },
  descricao: String,
  duracao: Number,
  observacoes: String
}, { timestamps: true });

export default mongoose.model('Attendance', attendanceSchema);
