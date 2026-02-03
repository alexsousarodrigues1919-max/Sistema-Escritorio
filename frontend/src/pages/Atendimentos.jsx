import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { attendanceAPI } from '../services/api';
import { FiPlus, FiEdit, FiTrash } from 'react-icons/fi';
import { format } from 'date-fns';

export default function Atendimentos() {
  const [atendimentos, setAtendimentos] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    dataAtendimento: '',
    descricao: '',
    duracao: '',
    observacoes: ''
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadAtendimentos();
  }, []);

  const loadAtendimentos = async () => {
    try {
      const response = await attendanceAPI.getAll();
      setAtendimentos(response.data);
    } catch (error) {
      console.error('Erro ao carregar atendimentos:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await attendanceAPI.update(editingId, formData);
      } else {
        await attendanceAPI.create(formData);
      }
      loadAtendimentos();
      setShowModal(false);
      resetForm();
    } catch (error) {
      console.error('Erro ao salvar atendimento:', error);
    }
  };

  const handleEdit = (atendimento) => {
    setFormData({
      ...atendimento,
      dataAtendimento: format(new Date(atendimento.dataAtendimento), "yyyy-MM-dd'T'HH:mm")
    });
    setEditingId(atendimento._id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Deseja realmente excluir este atendimento?')) {
      try {
        await attendanceAPI.delete(id);
        loadAtendimentos();
      } catch (error) {
        console.error('Erro ao deletar atendimento:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      dataAtendimento: '',
      descricao: '',
      duracao: '',
      observacoes: ''
    });
    setEditingId(null);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Atendimentos</h1>
          <button
            onClick={() => { resetForm(); setShowModal(true); }}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-blue-700"
          >
            <FiPlus />
            <span>Novo Atendimento</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {atendimentos.map((atendimento) => (
            <div key={atendimento._id} className="bg-white p-6 rounded-lg shadow">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-lg">
                    Cliente: {atendimento.cliente?.nome}
                  </h3>
                  <p className="text-sm text-gray-500">
                    Profissional: {atendimento.profissional?.nome}
                  </p>
                </div>
                <div className="flex space-x-2">
                  <button onClick={() => handleEdit(atendimento)} className="text-blue-600">
                    <FiEdit />
                  </button>
                  <button onClick={() => handleDelete(atendimento._id)} className="text-red-600">
                    <FiTrash />
                  </button>
                </div>
              </div>
              <p className="text-gray-600 mb-2">{atendimento.descricao}</p>
              <div className="text-sm text-gray-500">
                <p>Data: {format(new Date(atendimento.dataAtendimento), 'dd/MM/yyyy HH:mm')}</p>
                <p>Duração: {atendimento.duracao} minutos</p>
              </div>
              {atendimento.observacoes && (
                <p className="text-sm text-gray-600 mt-2 italic">
                  Obs: {atendimento.observacoes}
                </p>
              )}
            </div>
          ))}
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-lg w-full max-w-2xl">
              <h2 className="text-2xl font-bold mb-4">
                {editingId ? 'Editar Atendimento' : 'Novo Atendimento'}
              </h2>
              <form onSubmit={handleSubmit}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Data/Hora</label>
                    <input
                      type="datetime-local"
                      value={formData.dataAtendimento}
                      onChange={(e) => setFormData({...formData, dataAtendimento: e.target.value})}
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
                  <div>
                    <label className="block text-sm font-medium mb-1">Duração (minutos)</label>
                    <input
                      type="number"
                      value={formData.duracao}
                      onChange={(e) => setFormData({...formData, duracao: e.target.value})}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Observações</label>
                    <textarea
                      value={formData.observacoes}
                      onChange={(e) => setFormData({...formData, observacoes: e.target.value})}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
                      rows="3"
                    />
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
