import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { useAuthStore } from '../store/authStore';
import { chatAPI } from '../services/api';
import { initSocket, onNewMessage, sendMessage, joinEquipe } from '../services/socket';
import { FiSend } from 'react-icons/fi';

export default function Chat() {
  const [mensagens, setMensagens] = useState([]);
  const [novaMensagem, setNovaMensagem] = useState('');
  const [tipoChat, setTipoChat] = useState('geral');
  const { user } = useAuthStore();

  useEffect(() => {
    initSocket(user?.id);
    if (user?.equipe) {
      joinEquipe(user.equipe);
    }
    loadMensagens();

    onNewMessage((mensagem) => {
      setMensagens((prev) => [...prev, mensagem]);
    });
  }, [tipoChat]);

  const loadMensagens = async () => {
    try {
      let response;
      if (tipoChat === 'geral') {
        response = await chatAPI.getGeral();
      } else if (tipoChat === 'equipe' && user?.equipe) {
        response = await chatAPI.getEquipe(user.equipe);
      }
      if (response) {
        setMensagens(response.data);
      }
    } catch (error) {
      console.error('Erro ao carregar mensagens:', error);
    }
  };

  const handleEnviarMensagem = (e) => {
    e.preventDefault();
    if (!novaMensagem.trim()) return;

    const dadosMensagem = {
      remetente: user.id,
      mensagem: novaMensagem,
      tipo: tipoChat,
      equipe: tipoChat === 'equipe' ? user.equipe : undefined
    };

    sendMessage(dadosMensagem);
    setNovaMensagem('');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow h-[calc(100vh-200px)] flex flex-col">
          <div className="p-4 border-b flex space-x-4">
            <button
              onClick={() => setTipoChat('geral')}
              className={`px-4 py-2 rounded ${tipoChat === 'geral' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
            >
              Chat Geral
            </button>
            {user?.equipe && (
              <button
                onClick={() => setTipoChat('equipe')}
                className={`px-4 py-2 rounded ${tipoChat === 'equipe' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
              >
                Chat da Equipe
              </button>
            )}
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {mensagens.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.remetente?._id === user?.id ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  msg.remetente?._id === user?.id 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-200 text-gray-800'
                }`}>
                  <p className="text-xs font-semibold mb-1">{msg.remetente?.nome}</p>
                  <p>{msg.mensagem}</p>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleEnviarMensagem} className="p-4 border-t flex space-x-2">
            <input
              type="text"
              value={novaMensagem}
              onChange={(e) => setNovaMensagem(e.target.value)}
              placeholder="Digite sua mensagem..."
              className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
            >
              <FiSend />
              <span>Enviar</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
