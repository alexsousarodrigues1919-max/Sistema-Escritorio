import jwt from 'jsonwebtoken';

export const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ message: 'Acesso negado. Token não fornecido.' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    req.userRole = decoded.papel;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token inválido.' });
  }
};

export const isDono = (req, res, next) => {
  if (req.userRole !== 'dono') {
    return res.status(403).json({ message: 'Acesso negado. Apenas o dono pode acessar.' });
  }
  next();
};

export const isDonoOrGerente = (req, res, next) => {
  if (req.userRole !== 'dono' && req.userRole !== 'gerente') {
    return res.status(403).json({ message: 'Acesso negado.' });
  }
  next();
};
