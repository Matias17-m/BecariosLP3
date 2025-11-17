import React from 'react';
import './App.css';  //importa estilos css
import Becarios from './Becarios';  //importa el componente becarios

function App() {
  return (
    <div className="App">
      {/* Título principal de la aplicación */}
      <h1>Consulta de Becarios</h1>
      
      {/* Componente que muestra la lista de becarios */}
      <Becarios />
    </div>
  );
}

export default App;
