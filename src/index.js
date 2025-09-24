import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// REMOVA qualquer import de CSS aqui
// NÃO importe './styles/globals.css' ou qualquer outro CSS

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);