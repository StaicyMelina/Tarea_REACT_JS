import React, {useEffect} from 'react'

const MensajeConsola = () => {

    // Este efecto se ejecuta solo una vez, después del montaje inicial del componente.
    useEffect(()=>{
        console.log('El componente se ha renderizado')
    },[])// Array de dependencias vacío

  return (
    <div>
      Mira la consola para ver el mensaje. Usando la tecla (F12)
    </div>
  )
}

export default MensajeConsola
