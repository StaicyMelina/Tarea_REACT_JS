import React, {useState, useEffect} from 'react'

const ContadorEffect = () => {

    const [contador, setContador] = useState(0)

    // El efecto se ejecuta después del montaje Y cada vez que la variable contador cambia
    useEffect (()=>{
        console.log(`El contador es de: ${contador} `)
    }, [contador]) // Array de dependencias se dispara únicamente si el valor de contador cambia

  return (
    <div>
      <p>Se ha hecho click {contador} veces</p>
      <button onClick={() => setContador(contador + 2)}> Incrementar </button>
    </div>
  )
}

export default ContadorEffect
