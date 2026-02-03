import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  senha: {
    type: String,
    required: true
  },
  papel: {
    type: String,
    enum: ['dono', 'desenvolvedor', 'gerente', 'profissional'],
    default: 'profissional'
  },
  equipe: {
    type: String
  },
  cargo: {
    type: String
  },
  telefone: String,
  avatar: String,
  ativo: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

userSchema.pre('save', async function(next) {
  if (!this.isModified('senha')) return next();
  this.senha = await bcrypt.hash(this.senha, 10);
  next();
});

userSchema.methods.compararSenha = async function(senha) {
  return await bcrypt.compare(senha, this.senha);
};

export default mongoose.model('User', userSchema);
