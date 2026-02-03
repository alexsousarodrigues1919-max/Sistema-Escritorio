import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { salaryAPI } from '../services/api';
import { format } from 'date-fns';

export default function Salarios() {
  const [salarios, setSalarios] = useState([]);

  useEffect(() => {
    loadSalarios();
  }, []);

  const loadSalarios = async () => {
    try {
      const response = await salaryAPI.getAll();
      setSalarios(response.data);
    } catch (error) {
      console.error('Erro ao carregar salários:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Salários</h1>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Profissional</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Mês</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Salário Base</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bonificações</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Descontos</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Líquido</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {salarios.map((salario) => (
                <tr key={salario._id}>
                  <td className="px-6 py-4 whitespace-nowrap">{salario.profissional?.nome}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {format(new Date(salario.mesReferencia), 'MM/yyyy')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">R$ {salario.salarioBase?.toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap">R$ {salario.bonificacoes?.toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap">R$ {salario.descontos?.toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap font-bold">R$ {salario.salarioLiquido?.toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded ${
                      salario.status === 'pago' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {salario.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
