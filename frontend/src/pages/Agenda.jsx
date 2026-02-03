import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { scheduleAPI } from '../services/api';
import { FiPlus, FiEdit, FiTrash } from 'react-icons/fi';
import { format } from 'date-fns';

export default function Agenda() {
  const [agendamentos, setAgendamentos] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    titulo: '',
    descricao: '',
    dataInicio: '',
    dataFim: '',
    tipo: 'tarefa',
    status: 'pendente'
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadAgendamentos();
  }, []);

  const loadAgendamentos = async () => {
    try {
      const response = await scheduleAPI.getAll();
      setAgendamentos(response.data);
    } catch (error) {
      console.error('Erro ao carregar agendamentos:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await scheduleAPI.update(editingId, formData);
      } else {
        await scheduleAPI.create(formData);
      }
      loadAgendamentos();
      setShowModal(false);
      resetForm();
    } catch (error) {
      console.error('Erro ao salvar agendamento:', error);
    }
  };

  const handleEdit = (agendamento) => {
    setFormData({
      ...agendamento,
      dataInicio: format(new Date(agendamento.dataInicio), "yyyy-MM-dd'T'HH:mm"),
      dataFim: format(new Date(agendamento.dataFim), "yyyy-MM-dd'T'HH:mm")
    });
    setEditingId(agendamento._id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Deseja realmente excluir este agendamento?')) {
      try {
        await scheduleAPI.delete(id);
        loadAgendamentos();
      } catch (error) {
        console.error('Erro ao deletar agendamento:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      titulo: '',
      descricao: '',
      dataInicio: '',
      dataFim: '',
      tipo: 'tarefa',
      status: 'pendente'
    });
    setEditingId(null);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Agenda</h1>
          <button
            onClick={() => { resetForm(); setShowModal(true); }}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-blue-700"
          >
            <FiPlus />
            <span>Novo Agendamento</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {agendamentos.map((agenda) => (
            <div key={agenda._id} className="bg-white p-4 rounded-lg shadow">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg">{agenda.titulo}</h3>
                <div className="flex space-x-2">
                  <button onClick={() => handleEdit(agenda)} className="text-blue-600">
                    <FiEdit />
                  </button>
                  <button onClick={() => handleDelete(agenda._id)} className="text-red-600">
                    <FiTrash />
                  </button>
                </div>
              </div>
              <p className="text-gray-600 text-sm mb-2">{agenda.descricao}</p>
              <div className="text-sm text-gray-500">
                <p>Início: {format(new Date(agenda.dataInicio), 'dd/MM/yyyy HH:mm')}</p>
                <p>Fim: {format(new Date(agenda.dataFim), 'dd/MM/yyyy HH:mm')}</p>
              </div>
              <div className="flex justify-between mt-3">
                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">{agenda.tipo}</span>
                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">{agenda.status}</span>
              </div>
            </div>
          ))}
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-lg w-full max-w-2xl">
              <h2 className="text-2xl font-bold mb-4">
                {editingId ? 'Editar Agendamento' : 'Novo Agendamento'}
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
                      <label className="block text-sm font-medium mb-1">Data/Hora Início</label>
                      <input
                        type="datetime-local"
                        value={formData.dataInicio}
                        onChange={(e) => setFormData({...formData, dataInicio: e.target.value})}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Data/Hora Fim</label>
                      <input
                        type="datetime-local"
                        value={formData.dataFim}
                        onChange={(e) => setFormData({...formData, dataFim: e.target.value})}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Tipo</label>
                      <select
                        value={formData.tipo}
                        onChange={(e) => setFormData({...formData, tipo: e.target.value})}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
                      >
                        <option value="reuniao">Reunião</option>
                        <option value="tarefa">Tarefa</option>
                        <option value="evento">Evento</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Status</label>
                      <select
                        value={formData.status}
                        onChange={(e) => setFormData({...formData, status: e.target.value})}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
                      >
                        <option value="pendente">Pendente</option>
                        <option value="em_andamento">Em Andamento</option>
                        <option value="concluido">Concluído</option>
                        <option value="cancelado">Cancelado</option>
                      </select>
                    </div>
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
