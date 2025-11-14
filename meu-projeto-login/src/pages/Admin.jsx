import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Admin() {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const userType = localStorage.getItem('userType');
    if (userType !== 'admin') {
      alert('Acesso restrito para administradores');
      navigate('/login');
      return;
    }
    
    carregarUsuarios();
  }, [navigate]);

  async function carregarUsuarios() {
    try {
      const response = await api.get('/usuarios');
      setUsuarios(response.data);
    } catch (error) {
      alert('Erro ao carregar usuários');
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    localStorage.clear();
    navigate('/');
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-700 flex items-center justify-center">
        <div className="text-white text-xl">Carregando...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-700 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8 bg-white/10 rounded-2xl p-6">
          <h1 className="text-4xl font-bold text-white">Painel do Administrador</h1>
          <button 
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg"
          >
            Sair
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-2xl text-center">
            <div className="text-4xl font-bold text-blue-600">{usuarios.length}</div>
            <div className="text-gray-600 font-semibold">Total de Usuários</div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-2xl text-center">
            <div className="text-4xl font-bold text-green-600">
              {usuarios.filter(u => u.tipo === 'usuario').length}
            </div>
            <div className="text-gray-600 font-semibold">Usuários Comuns</div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-2xl text-center">
            <div className="text-4xl font-bold text-purple-600">
              {usuarios.filter(u => u.tipo === 'admin').length}
            </div>
            <div className="text-gray-600 font-semibold">Administradores</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6">
            <h2 className="text-2xl font-bold text-white">Lista de Usuários Cadastrados</h2>
          </div>

          <div className="p-6">
            {usuarios.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600 text-xl">Nenhum usuário cadastrado</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full bg-white">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="py-4 px-6 text-left font-semibold text-gray-700">ID</th>
                      <th className="py-4 px-6 text-left font-semibold text-gray-700">Nome</th>
                      <th className="py-4 px-6 text-left font-semibold text-gray-700">Email</th>
                      <th className="py-4 px-6 text-left font-semibold text-gray-700">Tipo</th>
                      <th className="py-4 px-6 text-left font-semibold text-gray-700">Data</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {usuarios.map((usuario) => (
                      <tr key={usuario.id} className="hover:bg-gray-50">
                        <td className="py-4 px-6">#{usuario.id}</td>
                        <td className="py-4 px-6 font-semibold">{usuario.nome}</td>
                        <td className="py-4 px-6">{usuario.email}</td>
                        <td className="py-4 px-6">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            usuario.tipo === 'admin' 
                              ? 'bg-purple-100 text-purple-800' 
                              : 'bg-blue-100 text-blue-800'
                          }`}>
                            {usuario.tipo}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          {new Date(usuario.data_cadastro).toLocaleDateString('pt-BR')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}