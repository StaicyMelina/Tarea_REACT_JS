import React, {useState } from 'react'

const Formulario = () => {

    // Estado único como objeto para almacenar todos los campos
    const [formData, setFormData] = useState({Nombre:'', Apellido:''}) 

    const ManejarCambio = (evento) => {
        // Desestructuración: obtiene el 'name' (clave del estado) y el 'value' (contenido escrito)
        const {name, value} = evento.target;
        setFormData(prevState => ({
            ...prevState,  // Mantiene o Copia los campos que no se están modificando
            [name]:value // Propiedad que actualiza el campo nombre o apellido
        }))
    }

    const ManejarSubmit = (evento) => {
        evento.preventDefault() // Previene la recarga de la página (comportamiento por defecto del formulario)
        console.log (`Nombre: ${formData.Nombre}, Apellido: ${formData.Apellido}`)
    }

  return (
    <form onSubmit={ManejarSubmit}>
      <input
      type='text'
      name='Nombre'
      placeholder='Escribir Nombre'
      value={formData.Nombre}
      onChange={ManejarCambio}
      />

      <input
      type='text'
      name='Apellido'
      placeholder='Escribir Apellido'
      value={formData.Apellido}
      onChange={ManejarCambio}
      />

      <button
      type='submit'>
        Enviar
      </button>
    </form>
  )
}

export default Formulario
