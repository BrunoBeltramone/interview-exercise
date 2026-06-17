// TODO 1: Agregar useEffect al import (ya está useState importado)
import { useState } from 'react'
import './ExampleComponent.css'

interface ExampleProps {
  enabled: boolean
}

export function ExampleComponent({ enabled }: ExampleProps) {
  // TODO 2: Agregar un estado para el contador usando useState
  // Ejemplo: const [count, setCount] = useState(0)

  // TODO 3: Agregar un useEffect que se ejecute cada vez que `enabled` cambie.
  // Debe imprimir en consola: console.log("enabled changed", enabled)
  // Recordá declarar correctamente el array de dependencias.

  return (
    <div className="example-component">
      <h2>ExampleComponent</h2>

      {/* TODO 4: Mostrar el valor del contador en pantalla (span o h3) */}

      {/* TODO 5: Agregar un botón que incremente el contador en 1 al hacer clic */}

      {/* TODO 6: Mostrar un texto que indique si el componente está habilitado o no.
          Ejemplo: "Estado: habilitado" / "Estado: deshabilitado" */}
    </div>
  )
}
