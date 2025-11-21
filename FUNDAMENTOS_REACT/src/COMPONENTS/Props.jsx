import React from 'react' // Importación básica para usar sintaxis JSX

// Definición de un Componente Funcional (Función flecha)
// El componente hijo recibe las propiedades como un objeto
const Props = ({Nombre, Apellido}) => {
  return (
    //El componente siempre debe retornar una única estructura JSX
    <div>
      Hola, {Nombre} {Apellido} // Accede al valor usando las propiedades nombre y apellido
    </div>
  )
}


export default Props //Exportación para que el componente pueda ser usado en otros archivos
