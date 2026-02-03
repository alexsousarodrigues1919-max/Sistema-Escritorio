import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { projectAPI } from '../services/api';
import { FiPlus, FiEdit, FiTrash, FiUpload } from 'react-icons/fi';

export default function Projetos() {
  const [projetos, setProjetos] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [formData, setFormData] = useState({
    titulo: '',
    descricao: '',
    status: 'planejamento',
    prioridade: 'media'
  });
  const [editingId, setEditingId] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    loadProjetos();
  }, []);

  const loadProjetos = async () => {
    try {
      const response = await projectAPI.getAll();
      setProjetos(response.data);
    } catch (error) {
      console.error('Erro ao carregar projetos:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await projectAPI.update(editingId, formData);
      } else {
        await projectAPI.create(formData);
      }
      loadProjetos();
      setShowModal(false);
      resetForm();
    } catch (error) {
      console.error('Erro ao salvar projeto:', error);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile) return;
    
    try {
      await projectAPI.uploadFile(selectedProject._id, selectedFile);
      loadProjetos();
      setShowUploadModal(false);
      setSelectedFile(null);
    } catch (error) {
      console.error('Erro ao fazer upload:', error);
    }
  };

  const handleEdit = (projeto) => {
    setFormData(projeto);
    setEditingId(projeto._id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Deseja realmente excluir este projeto?')) {
      try {
        await projectAPI.delete(id);
        loadProjetos();
      } catch (error) {
        console.error('Erro ao deletar projeto:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      titulo: '',
      descricao: '',
      status: 'planejamento',
      prioridade: 'media'
    });
    setEditingId(null);
  };

  const openUploadModal = (projeto) => {
    setSelectedProject(projeto);
    setShowUploadModal(true);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Projetos</h1>
          <button
            onClick={() => { resetForm(); setShowModal(true); }}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-blue-700"
          >
            <FiPlus />
            <span>Novo Projeto</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projetos.map((projeto) => (
            <div key={projeto._id} className="bg-white p-6 rounded-lg shadow">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-bold text-xl">{projeto.titulo}</h3>
                <div className="flex space-x-2">
                  <button onClick={() => handleEdit(projeto)} className="text-blue-600">
                    <FiEdit />
                  </button>
                  <button onClick={() => openUploadModal(projeto)} className="text-green-600">
                    <FiUpload />
                  </button>
                  <button onClick={() => handleDelete(projeto._id)} className="text-red-600">
                    <FiTrash />
                  </button>
                </div>
              </div>
              <p className="text-gray-600 mb-3">{projeto.descricao}</p>
              <div className="flex justify-between">
                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">{projeto.status}</span>
                <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded">{projeto.prioridade}</span>
              </div>
              {projeto.arquivos && projeto.arquivos.length > 0 && (
                <div className="mt-3 text-sm text-gray-500">
                  {projeto.arquivos.length} arquivo(s) anexado(s)
                </div>
              )}
            </div>
          ))}
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-lg w-full max-w-2xl">
              <h2 className="text-2xl font-bold mb-4">
                {editingId ? 'Editar Projeto' : 'Novo Projeto'}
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
                      rows="4"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Status</label>
                      <select
                        value={formData.status}
                        onChange={(e) => setFormData({...formData, status: e.target.value})}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
                      >
                        <option value="planejamento">Planejamento</option>
                        <option value="em_desenvolvimento">Em Desenvolvimento</option>
                        <option value="em_revisao">Em Revisão</option>
                        <option value="concluido">Concluído</option>
                        <option value="cancelado">Cancelado</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Prioridade</label>
                      <select
                        value={formData.prioridade}
                        onChange={(e) => setFormData({...formData, prioridade: e.target.value})}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
                      >
                        <option value="baixa">Baixa</option>
                        <option value="media">Média</option>
                        <option value="alta">Alta</option>
                        <option value="urgente">Urgente</option>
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

        {showUploadModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-lg w-full max-w-md">
              <h2 className="text-2xl font-bold mb-4">Enviar Arquivo</h2>
              <form onSubmit={handleUpload}>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Selecione o arquivo</label>
                  <input
                    type="file"
                    onChange={(e) => setSelectedFile(e.target.files[0])}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => { setShowUploadModal(false); setSelectedFile(null); }}
                    className="px-4 py-2 border rounded-lg hover:bg-gray-100"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Enviar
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
