import React, {useState} from 'react'

const InputTexto = () => {

    const [texto, setTexto] = useState('')

    const ManejarCambio = (evento) => {
        setTexto(evento.target.value)
    }

  return (
    <div>
      <input 
      type = 'text'
      value={texto}
      onChange={ManejarCambio}
      placeholder='Escribir algo'
      />

      <p>Se ha escrito: {texto}</p>
    </div>
  )
}

export default InputTexto
