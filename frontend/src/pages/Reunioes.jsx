import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { meetingAPI } from '../services/api';
import { FiPlus, FiEdit, FiTrash } from 'react-icons/fi';
import { format } from 'date-fns';

export default function Reunioes() {
  const [reunioes, setReunioes] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    titulo: '',
    descricao: '',
    dataReuniao: '',
    duracao: '',
    link: '',
    status: 'agendada'
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadReunioes();
  }, []);

  const loadReunioes = async () => {
    try {
      const response = await meetingAPI.getAll();
      setReunioes(response.data);
    } catch (error) {
      console.error('Erro ao carregar reuniões:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await meetingAPI.update(editingId, formData);
      } else {
        await meetingAPI.create(formData);
      }
      loadReunioes();
      setShowModal(false);
      resetForm();
    } catch (error) {
      console.error('Erro ao salvar reunião:', error);
    }
  };

  const handleEdit = (reuniao) => {
    setFormData({
      ...reuniao,
      dataReuniao: format(new Date(reuniao.dataReuniao), "yyyy-MM-dd'T'HH:mm")
    });
    setEditingId(reuniao._id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Deseja realmente excluir esta reunião?')) {
      try {
        await meetingAPI.delete(id);
        loadReunioes();
      } catch (error) {
        console.error('Erro ao deletar reunião:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      titulo: '',
      descricao: '',
      dataReuniao: '',
      duracao: '',
      link: '',
      status: 'agendada'
    });
    setEditingId(null);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Reuniões</h1>
          <button
            onClick={() => { resetForm(); setShowModal(true); }}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-blue-700"
          >
            <FiPlus />
            <span>Nova Reunião</span>
          </button>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Título</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Data</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Duração (min)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {reunioes.map((reuniao) => (
                <tr key={reuniao._id}>
                  <td className="px-6 py-4 whitespace-nowrap">{reuniao.titulo}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {format(new Date(reuniao.dataReuniao), 'dd/MM/yyyy HH:mm')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">{reuniao.duracao}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                      {reuniao.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => handleEdit(reuniao)}
                      className="text-blue-600 hover:text-blue-800 mr-3"
                    >
                      <FiEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(reuniao._id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <FiTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-lg w-full max-w-2xl">
              <h2 className="text-2xl font-bold mb-4">
                {editingId ? 'Editar Reunião' : 'Nova Reunião'}
              </h2>
              <form onSubmit={handleSubmit}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Título</label>
                    <input
                      type="text"
                      value={formData.titulo}
                      onChange={(e) => setFormData({...formData, titulo: e.target.value})}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Descrição</label>
                    <textarea
                      value={formData.descricao}
                      onChange={(e) => setFormData({...formData, descricao: e.target.value})}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
                      rows="3"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Data/Hora</label>
                      <input
                        type="datetime-local"
                        value={formData.dataReuniao}
                        onChange={(e) => setFormData({...formData, dataReuniao: e.target.value})}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Duração (minutos)</label>
                      <input
                        type="number"
                        value={formData.duracao}
                        onChange={(e) => setFormData({...formData, duracao: e.target.value})}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Link da Reunião</label>
                    <input
                      type="url"
                      value={formData.link}
                      onChange={(e) => setFormData({...formData, link: e.target.value})}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
                      placeholder="https://meet.google.com/..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Status</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({...formData, status: e.target.value})}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
                    >
                      <option value="agendada">Agendada</option>
                      <option value="em_andamento">Em Andamento</option>
                      <option value="concluida">Concluída</option>
                      <option value="cancelada">Cancelada</option>
                    </select>
                  </div>
                </div>
                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    type="button"
                    onClick={() => { setShowModal(false); resetForm(); }}
                    className="px-4 py-2 border rounded-lg hover:bg-gray-100"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Salvar
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
