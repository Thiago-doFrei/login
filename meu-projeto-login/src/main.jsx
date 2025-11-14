import React from 'react';
import ReactDOM from 'react-dom/client';

function App() {
  return (
    <div style={{
      padding: '50px',
      textAlign: 'center',
      backgroundColor: '#4F46E5',
      color: 'white',
      minHeight: '100vh',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>🎉 SISTEMA FUNCIONANDO!</h1>
      <p style={{ fontSize: '24px' }}>React + Vite está rodando perfeitamente!</p>
      <div style={{ marginTop: '30px' }}>
        <a href="/login" style={{
          padding: '15px 30px',
          fontSize: '18px',
          backgroundColor: 'white',
          color: '#4F46E5',
          textDecoration: 'none',
          borderRadius: '10px',
          margin: '10px',
          display: 'inline-block'
        }}>
          Ir para Login
        </a>
        <a href="/cadastro" style={{
          padding: '15px 30px',
          fontSize: '18px',
          backgroundColor: 'green',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '10px',
          margin: '10px',
          display: 'inline-block'
        }}>
          Ir para Cadastro
        </a>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);