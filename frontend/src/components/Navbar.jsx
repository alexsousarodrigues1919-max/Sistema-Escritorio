import { Link, useNavigate } from 'react-router-dom';
import { FiLogOut, FiMenu } from 'react-icons/fi';
import { useAuthStore } from '../store/authStore';

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <h1 className="text-xl font-bold">Sistema de Gestão</h1>
            <div className="hidden md:flex space-x-4">
              <Link to="/dashboard" className="hover:bg-blue-700 px-3 py-2 rounded">Dashboard</Link>
              <Link to="/clientes" className="hover:bg-blue-700 px-3 py-2 rounded">Clientes</Link>
              <Link to="/agenda" className="hover:bg-blue-700 px-3 py-2 rounded">Agenda</Link>
              <Link to="/projetos" className="hover:bg-blue-700 px-3 py-2 rounded">Projetos</Link>
              <Link to="/reunioes" className="hover:bg-blue-700 px-3 py-2 rounded">Reuniões</Link>
              <Link to="/atendimentos" className="hover:bg-blue-700 px-3 py-2 rounded">Atendimentos</Link>
              {(user?.papel === 'dono' || user?.papel === 'gerente') && (
                <>
                  <Link to="/salarios" className="hover:bg-blue-700 px-3 py-2 rounded">Salários</Link>
                  <Link to="/despesas" className="hover:bg-blue-700 px-3 py-2 rounded">Despesas</Link>
                  <Link to="/profissionais" className="hover:bg-blue-700 px-3 py-2 rounded">Profissionais</Link>
                </>
              )}
              <Link to="/chat" className="hover:bg-blue-700 px-3 py-2 rounded">Chat</Link>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="text-sm">{user?.nome}</span>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 hover:bg-blue-700 px-3 py-2 rounded"
            >
              <FiLogOut />
              <span>Sair</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
