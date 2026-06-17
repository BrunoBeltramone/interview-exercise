import { useState } from 'react'
import { ExampleComponent } from './components/ExampleComponent'
import './App.css'

function App() {
  // TODO: Reemplazar este valor fijo por un estado usando useState
  // Ejemplo: const [enabled, setEnabled] = useState(true)
  const enabled = true

  return (
    <div className="app">
      <h1>Interview Exercise</h1>

      <ExampleComponent enabled={enabled} />

      {/* TODO: Agregar un botón que alterne el valor de `enabled`
          Al hacer clic debería cambiar de true a false y viceversa.
          Verificá en la consola del navegador que el useEffect de
          ExampleComponent se dispare cada vez que enabled cambie. */}
    </div>
  )
}

export default App
