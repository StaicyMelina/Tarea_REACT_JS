import { useState } from "react"
import Contador from "./COMPONENTS/Contador"
import Controles from "./COMPONENTS/Controles"
import Props from "./COMPONENTS/Props"
import InputTexto from "./COMPONENTS/InputTexto"
import Formulario from "./COMPONENTS/Formulario"
import MensajeCondicional from "./COMPONENTS/MensajeCondicional"
import Sesion from "./COMPONENTS/Sesion"
import MensajeConsola from "./COMPONENTS/MensajeConsola"
import ContadorEffect from "./COMPONENTS/ContadorEffect"
import ConsumoAPI from "./COMPONENTS/ConsumoAPI"

function App() {

  const [contador, setContador] = useState (0) // El estado principal se define en el componente padre

  const Nombre = "Staicy" // El padre(App.jsx) define la propiedad 'nombre' y le asigna un valor (string)
  const Apellido = "Toruño Mendieta"

  return (
    <>
      <Props Nombre = {Nombre} Apellido = {Apellido}/>
      <hr/>
      <Contador contador = {contador}/> {/* Pasa el valor actual (Variable) al componente de visualización */}
      <Controles setContador = {setContador}/> {/* Pasa la función para actualizar (Setter) al componente de control */}
      <hr/>
      <InputTexto/>
      <hr/>
      <Formulario/>
      <hr/>
      <MensajeCondicional/>
      <hr/>
      <Sesion/>
      <hr/>
      <MensajeConsola/>
      <hr/>
      <ContadorEffect/>
      <hr/>
      <ConsumoAPI/>
    </>
  )
}

export default App
