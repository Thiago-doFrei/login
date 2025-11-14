import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 flex flex-col items-center justify-center text-white p-6">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4">Sistema de Login</h1>
        <p className="text-xl opacity-90">Cadastro e gestão de usuários</p>
      </div>
      
      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-white/20">
        <h2 className="text-2xl font-semibold mb-6 text-center">Escolha uma opção</h2>
        
        <div className="flex flex-col gap-4">
          <Link 
            to="/login" 
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 text-center shadow-lg text-lg"
          >
            Fazer Login
          </Link>
          
          <Link 
            to="/cadastro" 
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 text-center shadow-lg text-lg"
          >
            Criar Cadastro
          </Link>
        </div>
      </div>
    </div>
  );
}