import './ExampleComponent.css'

// TODO 1: Crear una interfaz para las props del componente y recibir un booleano

export function ExampleComponent() {

  // TODO 2: Agregar un useEffect que haga un console.log cada vez que la prop cambie.

  return (
    <div className="example-component">
      <h2>ExampleComponent</h2>

      {/* TODO 3: Mostrar un texto que indique si el componente está habilitado o no.
          Ejemplo: "Estado: habilitado" / "Estado: deshabilitado" */}
    </div>
  )
}
