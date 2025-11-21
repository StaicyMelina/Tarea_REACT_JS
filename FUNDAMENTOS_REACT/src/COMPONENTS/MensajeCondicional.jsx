import React, {useState} from 'react'

const MensajeCondicional = () => {

    const [mensaje, setMensaje] = useState ('')

  return (
    <div>
      <input
      type='text'
      placeholder='Escribir un mensaje'
      value={mensaje}
      onChange={(evento)=> setMensaje(evento.target.value)}
      />
      
      {/* Condicional Ternario: Si 'mensaje' es true, muestra Parrafo 1; si es false, muestra Parrafo 2*/}
      {mensaje ? <p>El mensaje es: {mensaje} </p> : <p>No se ha ingresado ningún mensaje</p>}
      
      {/* Condicional Lógico AND (&&): Muestra el botón solo si 'mensaje' es true */}
      {mensaje && <button onClick={()=>{alert(`Mensaje Enviado, Mensaje: ${mensaje}`)}}> Enviar </button>}
    </div>
  )
}

export default MensajeCondicional
