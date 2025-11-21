# Guía de Demostración Funcional: Sistema de Becarios

Esta guía está diseñada para una demostración completa (API + Frontend), explicando tanto lo que se ve (Visual) como lo que sucede internamente en el código (`Becarios.js`).

---

## Parte 1: Preparación

1.  **Backend**: Asegúrate de que el servidor esté corriendo en el puerto 3001.
    *   `cd backend` -> `npm start`
2.  **Frontend**: Asegúrate de que la app React esté corriendo en el puerto 3000.
    *   `cd frontend` -> `npm start`

---

## Parte 2: Guion Secuencial (Paso a Paso)

Usa esta tabla para narrar tu demostración. La columna "Explicación Técnica" es lo que dirás para demostrar dominio del código `Becarios.js`.

| Fase | Acción del Usuario (Visual) | Qué pasa en `Becarios.js` (Explicación Técnica) |
| :--- | :--- | :--- |
| **1. Carga Inicial** | **Abrir la página**<br>El usuario entra y ve la lista de becarios y los filtros cargados. | **1. Montaje del Componente (`useEffect`)**<br>• Al iniciar, React ejecuta el hook `useEffect` (línea 32).<br>• Se hace una petición **HTTP GET** con `axios` a `http://localhost:3001/becarios`.<br>• **Procesamiento de Datos**: <br>&nbsp;&nbsp;- Se guardan *todos* los datos en el estado `becarios`.<br>&nbsp;&nbsp;- Se inicializa el estado `becariosFiltrados` con la misma data.<br>&nbsp;&nbsp;- Se extraen valores únicos (usando `new Set`) para llenar los desplegables (Universidad, Programa, etc.). |
| **2. Filtrado (Texto)** | **Escribir un nombre**<br>Ej: Escribir "Juan" en el buscador. | **2. Evento `onChange` y Debounce**<br>• Al escribir, se actualiza el estado `filtroNombre`.<br>• **Detalle Clave**: El código tiene un pequeño retardo (`setTimeout` de 300ms) en la línea 142. Esto permite que el usuario termine de escribir antes de filtrar, mejorando el rendimiento. |
| **3. Filtrado (Select)** | **Seleccionar Universidad**<br>Ej: Elegir "UNA" en el desplegable. | **3. Actualización de Estado**<br>• El evento `onChange` del `<select>` actualiza inmediatamente el estado `filtroUniversidad`.<br>• Los desplegables se llenan dinámicamente con el array `opcionesUniversidad` que calculamos al inicio. |
| **4. Ejecución** | **Clic en "Aplicar Filtros"**<br>(O automático al escribir nombre) | **4. Función `aplicarFiltros()`**<br>• Esta es la lógica central (línea 69).<br>• Toma el array original `becarios` y ejecuta `.filter()`.<br>• Verifica **todas** las condiciones a la vez (AND lógico):<br>&nbsp;&nbsp;`coincideUniversidad && coincidePrograma && coincideNombre ...`<br>• Finalmente, actualiza `setBecariosFiltrados` con los resultados, lo que fuerza a React a redibujar la lista. |
| **5. Renderizado** | **Ver Resultados**<br>La lista muestra menos ítems y el contador baja. | **5. Renderizado Condicional**<br>• El JSX (HTML en JS) lee del estado `becariosFiltrados`.<br>• Si el array está vacío, muestra un mensaje de "No hay resultados".<br>• Si hay datos, usa `.map()` para generar una tarjeta `<li>` por cada becario encontrado. |
| **6. Reset** | **Clic en "Limpiar Filtros"** | **6. Función `limpiarFiltros()`**<br>• Restablece todos los estados de los filtros (`filtroNombre`, `filtroUniversidad`, etc.) a cadenas vacías `''`.<br>• Vuelve a copiar el array completo `becarios` dentro de `becariosFiltrados` para mostrar todo de nuevo. |

---

## Parte 3: Preguntas Frecuentes (Cheat Sheet)

Si te preguntan...

*   **"¿Cómo manejas los datos?"**
    *   "Uso dos estados principales: `becarios` (la fuente de verdad intacta) y `becariosFiltrados` (lo que se muestra en pantalla). Esto evita tener que volver a llamar a la API cada vez que filtro."

*   **"¿De dónde salen las opciones de los filtros?"**
    *   "Se generan dinámicamente al cargar la página. Recorro todos los datos recibidos y uso `Set` de JavaScript para eliminar duplicados, así si agrego un becario de una nueva universidad en la base de datos, el filtro aparece automáticamente."

*   **"¿La búsqueda es sensible a mayúsculas?"**
    *   "No. En la línea 83 convierto tanto el nombre del becario como el texto de búsqueda a minúsculas (`.toLowerCase()`) para asegurar que 'juan' encuentre a 'Juan'."
