import React from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const userName = localStorage.getItem('userName');

  function handleLogout() {
    localStorage.clear();
    navigate('/');
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-green-600 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8 bg-white/10 rounded-2xl p-6">
          <h1 className="text-4xl font-bold text-white">Dashboard do Usuário</h1>
          <button 
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg"
          >
            Sair
          </button>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-2xl">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Bem-vindo, {userName}!</h2>
          <p className="text-gray-600">Sua conta foi criada com sucesso.</p>
        </div>
      </div>
    </div>
  );
}