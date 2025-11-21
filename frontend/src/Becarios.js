import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Becarios() {
  //definimos los estados

  //estado para guardar todos los becarios que vienen del backend
  const [becarios, setBecarios] = useState([]);

  //estado para guardar los becarios despues de filtrarlos
  const [becariosFiltrados, setBecariosFiltrados] = useState([]);

  //estados para guardar las opciones de los select (universidades, programas, tipos)
  const [opcionesUniversidad, setOpcionesUniversidad] = useState([]);
  const [opcionesPrograma, setOpcionesPrograma] = useState([]);
  const [opcionesTipoBeca, setOpcionesTipoBeca] = useState([]);
  const [opcionesDepartamento, setOpcionesDepartamento] = useState([]);
  const [opcionesPaisDestino, setOpcionesPaisDestino] = useState([]);




  //estados para guardar los valores seleccionados en los filtros
  const [filtroUniversidad, setFiltroUniversidad] = useState('');
  const [filtroPrograma, setFiltroPrograma] = useState('');
  const [filtroNombre, setFiltroNombre] = useState('');
  const [filtroTipoBeca, setFiltroTipoBeca] = useState('');
  const [filtroDepartamento, setFiltroDepartamento] = useState('');
  const [filtroPaisDestino, setFiltroPaisDestino] = useState('');

  //parte mas importante : ir al servidor y traer los datos
  useEffect(() => {
    //Funcion asincronica para obtener los datos
    axios.get('http://localhost:3001/becarios') // se hace peticion get con axios
      .then(response => {
        const data = Array.isArray(response.data) ? response.data : (response.data && response.data.rows) ? response.data.rows : [];
        console.log('Datos recibidos del backend:', data.length, 'becarios');

        //console.log("Departamentos origen crudos:", data.map(b => b.DEPARTAMENTO_RESIDENCIA));

        //guardar todos los becarios
        setBecarios(data);

        //inicialmente, mostrar todos los becarios sin filtrar
        setBecariosFiltrados(data);

        //extraer las opciones unicas para cada filtro
        const universidades = [...new Set(data.map(b => b.UNIVERSIDAD))];
        const programas = [...new Set(data.map(b => b.NOMBRE_PROGRAMA_ESTUDIO))];
        const tipos = [...new Set(data.map(b => b.TIPO_BECA_RESUMEN))];
        const departamentos = [...new Set(data.map(b => b.DEPARTAMENTO_RESIDENCIA))];
        const paises = [...new Set(data.map(b => b.PAIS_DESTINO))];

        //guardar en los estados
        setOpcionesUniversidad(universidades);
        setOpcionesPrograma(programas);
        setOpcionesTipoBeca(tipos);
        setOpcionesDepartamento(departamentos);
        setOpcionesPaisDestino(paises);
      })
      .catch(error => {
        // Si hay error mostrarlo en la consola
        console.error('Error al obtener los becarios:', error);
      });
  }, []); // [] significa que esto solo se ejecuta 1 vez cuando el componente monta

  // Funcion / Logica de filtros
  const aplicarFiltros = () => {  //toma la lista completa de becarios y aplica los filtros para obtener la lista filtrada
    //filtrar los becarios usando filter()
    const filtrados = becarios.filter(b => {
      //condicion 1: Si no hay filtro de universidad, incluir. Si hay, comparar.
      const cumpleFiltroUniversidad = filtroUniversidad === '' || b.UNIVERSIDAD === filtroUniversidad;

      //condicion 2: Si no hay filtro de programa, incluir. Si hay, comparar.
      const cumpleFiltroPrograma = filtroPrograma === '' || b.NOMBRE_PROGRAMA_ESTUDIO === filtroPrograma;

      //condicion 3: Si no hay filtro de tipo, incluir. Si hay, comparar.
      const cumpleFiltroTipo = filtroTipoBeca === '' || b.TIPO_BECA_RESUMEN === filtroTipoBeca;

      //condicion 4: Buscar en nombre y apellido (case-insensitive)
      const cumpleBusqueda = filtroNombre === '' ||
        (b.NOMBRES + ' ' + b.APELLIDOS).toLowerCase().includes(filtroNombre.toLowerCase());

      const cumpleFiltroDepartamento = filtroDepartamento === '' || b.DEPARTAMENTO_RESIDENCIA === filtroDepartamento;

      const cumpleFiltroPaisDestino = filtroPaisDestino === '' || b.PAIS_DESTINO === filtroPaisDestino;


      //devolver true si todas las condiciones se cumplen
      return cumpleFiltroUniversidad
        && cumpleFiltroPrograma
        && cumpleFiltroTipo
        && cumpleBusqueda
        && cumpleFiltroDepartamento
        && cumpleFiltroPaisDestino;
    });

    //guardar los becarios filtrados
    setBecariosFiltrados(filtrados);
  };

  //Funcion para limpiar todos los filtrs

  const limpiarFiltros = () => {
    setFiltroUniversidad('');
    setFiltroPrograma('');
    setFiltroNombre('');
    setFiltroTipoBeca('');
    setBecariosFiltrados(becarios);
    setFiltroDepartamento('');
    setFiltroPaisDestino(''); // Mostrar todos los becarios nuevamente
  };

  //renderizar el JSX (lo que ve el usuario) 

  return (
    <div>
      {/* Titulo */}
      <h2>Listado de Becarios</h2>

      {/* Contador de becarios */}
      <div style={{ marginBottom: '15px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '5px' }}>
        <strong>Total de Becados:</strong> {becarios.length}
        {becariosFiltrados.length !== becarios.length && (
          <span> | <strong>Becados Filtrados:</strong> {becariosFiltrados.length}</span>
        )}
      </div>

      {/* Seccion de Filtros */}
      <div style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '5px' }}>

        {/* Filtro por nombre */}
        <div style={{ marginBottom: '10px' }}>
          <label>Buscar por nombre o apellido: </label>
          <input
            type="text"
            value={filtroNombre}
            onChange={(e) => {
              setFiltroNombre(e.target.value);
              //aplicar filtros automaticamente despues de escribir
              setTimeout(() => aplicarFiltros(), 300);
            }}
            placeholder="Escribe para buscar..."
            style={{ marginLeft: '10px', padding: '5px', width: '200px' }}
          />
        </div>

        {/*filtro por universidad */}
        <div style={{ marginBottom: '10px' }}>
          <label>Universidad: </label>
          <select
            value={filtroUniversidad}
            onChange={(e) => setFiltroUniversidad(e.target.value)}
            style={{ marginLeft: '10px', padding: '5px', width: '500px' }}
          >
            <option value=''>--Todas--</option>
            {opcionesUniversidad.map((uni, i) => (
              <option key={i} value={uni}>{uni}</option>
            ))}
          </select>
        </div>

        {/*filtro por programa de estudio */}
        <div style={{ marginBottom: '10px' }}>
          <label>Programa de Estudio: </label>
          <select
            value={filtroPrograma}
            onChange={(e) => setFiltroPrograma(e.target.value)}
            style={{ marginLeft: '10px', padding: '5px', width: '500px' }}
          >
            <option value=''>--Todos--</option>
            {opcionesPrograma.map((prog, i) => (
              <option key={i} value={prog}>{prog}</option>
            ))}
          </select>
        </div>

        {/*filtro por tipo de beca */}
        <div style={{ marginBottom: '10px' }}>
          <label>Tipo de Beca: </label>
          <select
            value={filtroTipoBeca}
            onChange={(e) => setFiltroTipoBeca(e.target.value)}
            style={{ marginLeft: '10px', padding: '5px' }}
          >
            <option value=''>--Todos--</option>
            {opcionesTipoBeca.map((t, i) => (
              <option key={i} value={t}>{t}</option>
            ))}
          </select>
        </div>

        {/* Filtro por departamento */}
        <div style={{ marginBottom: '10px' }}>
          <label>Departamento Origen: </label>
          <select
            value={filtroDepartamento}
            onChange={(e) => setFiltroDepartamento(e.target.value)}
            style={{ marginLeft: '10px', padding: '5px' }}
          >
            <option value=''>--Todos--</option>
            {opcionesDepartamento.map((dep, i) => (
              <option key={i} value={dep}>{dep}</option>
            ))}
          </select>
        </div>

        {/* Filtro por pais destino */}
        <div style={{ marginBottom: '10px' }}>
          <label>País Destino: </label>
          <select
            value={filtroPaisDestino}
            onChange={(e) => setFiltroPaisDestino(e.target.value)}
            style={{ marginLeft: '10px', padding: '5px' }}
          >
            <option value=''>--Todos--</option>
            {opcionesPaisDestino.map((pais, i) => (
              <option key={i} value={pais}>{pais}</option>
            ))}
          </select>
        </div>

        {/*botones */}
        <div style={{ marginTop: '15px' }}>
          <button
            onClick={aplicarFiltros}
            style={{
              padding: '10px 20px',
              marginRight: '10px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Aplicar Filtros
          </button>
          <button
            onClick={limpiarFiltros}
            style={{
              padding: '10px 20px',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Limpiar Filtros
          </button>
        </div>
      </div>

      {/*lista de becarios */}
      <div>
        <h3>Resultados ({becariosFiltrados.length})</h3>
        {becariosFiltrados.length === 0 ? (
          <p>No hay becarios que coincidan con los filtros seleccionados.</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {becariosFiltrados.map((b, i) => (
              <li
                key={i}
                style={{
                  padding: '10px',
                  marginBottom: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                  backgroundColor: '#f9f9f9'
                }}
              >
                <strong>{b.NOMBRES} {b.APELLIDOS}</strong>
                <br />
                <small>
                  Universidad: {b.UNIVERSIDAD} |
                  Pais: {b.PAIS_DESTINO} |
                  Programa: {b.NOMBRE_PROGRAMA_ESTUDIO} |
                  Tipo: {b.TIPO_BECA_RESUMEN} |
                  Departamento : {b.DEPARTAMENTO_RESIDENCIA}
                </small>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Becarios;
