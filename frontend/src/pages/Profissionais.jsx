import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { userAPI } from '../services/api';

export default function Profissionais() {
  const [profissionais, setProfissionais] = useState([]);

  useEffect(() => {
    loadProfissionais();
  }, []);

  const loadProfissionais = async () => {
    try {
      const response = await userAPI.getAll();
      setProfissionais(response.data);
    } catch (error) {
      console.error('Erro ao carregar profissionais:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Profissionais</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profissionais.map((prof) => (
            <div key={prof._id} className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {prof.nome?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-bold text-lg">{prof.nome}</h3>
                  <p className="text-sm text-gray-500">{prof.cargo}</p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <p><span className="font-semibold">Email:</span> {prof.email}</p>
                <p><span className="font-semibold">Equipe:</span> {prof.equipe || 'Não atribuída'}</p>
                <p><span className="font-semibold">Papel:</span> {prof.papel}</p>
                {prof.telefone && (
                  <p><span className="font-semibold">Telefone:</span> {prof.telefone}</p>
                )}
              </div>
              <div className="mt-4">
                <span className={`px-2 py-1 text-xs rounded ${
                  prof.ativo 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {prof.ativo ? 'Ativo' : 'Inativo'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
