import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Clientes from './pages/Clientes';
import Agenda from './pages/Agenda';
import Projetos from './pages/Projetos';
import Reunioes from './pages/Reunioes';
import Atendimentos from './pages/Atendimentos';
import Salarios from './pages/Salarios';
import Despesas from './pages/Despesas';
import Profissionais from './pages/Profissionais';
import Chat from './pages/Chat';
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/clientes" element={<PrivateRoute><Clientes /></PrivateRoute>} />
        <Route path="/agenda" element={<PrivateRoute><Agenda /></PrivateRoute>} />
        <Route path="/projetos" element={<PrivateRoute><Projetos /></PrivateRoute>} />
        <Route path="/reunioes" element={<PrivateRoute><Reunioes /></PrivateRoute>} />
        <Route path="/atendimentos" element={<PrivateRoute><Atendimentos /></PrivateRoute>} />
        <Route path="/salarios" element={<PrivateRoute><Salarios /></PrivateRoute>} />
        <Route path="/despesas" element={<PrivateRoute><Despesas /></PrivateRoute>} />
        <Route path="/profissionais" element={<PrivateRoute><Profissionais /></PrivateRoute>} />
        <Route path="/chat" element={<PrivateRoute><Chat /></PrivateRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
