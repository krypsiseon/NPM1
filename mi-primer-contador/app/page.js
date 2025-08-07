'use client'; // Necesario para usar hooks como useState en el App Router

import { useState } from 'react'; // Importamos el hook useState para el estado

export default function Home() {
  // 1. Declarar el estado del contador usando useState. Empieza en 0.
  const [count, setCount] = useState(0);

  // 2. Función para actualizar el estado cuando se haga clic en el botón.
  const handleIncrement = () => {
    setCount(count + 1); // Incrementa el valor del estado
  };

  // 3. Estructura de la interfaz usando JSX.
  return (
    // JSX debe devolver un solo elemento raíz. Usamos un div simple.
    <div>
      {/* Usamos etiquetas HTML como h1 y p */}
      <h1>Mi Primer Contador con Next.js</h1>

      {/* Insertamos la variable 'count' (el estado) usando llaves {} */}
      <p>El contador está en: {count}</p>

      {/* Botón que llama a handleIncrement cuando se hace clic (evento onClick con camelCase) */}
      <button onClick={handleIncrement}>
        Incrementar
      </button>

      {/* Un pequeño ejemplo de expresión JavaScript en JSX */}
      <p>El doble del contador es: {count * 2}</p>
    </div>
  );
}