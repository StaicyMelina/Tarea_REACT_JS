import React, {useState, useEffect} from 'react'

const ConsumoAPI = () => {

    const [data, setData] = useState("")

    const getData = async () => {
        try {
            const response = await fetch('https://api.sampleapis.com/beers/ale') // Petición de la data (asíncrona)
            const json = await response.json() // Convierte la respuesta a formato JSON (asíncrono)
            setData(json) // Almacena los datos en el estado, lo que re-renderiza el componente
        } catch (error) {
            setData(error.message) // Captura y maneja errores de la solicitud
        }
    }

    useEffect(()=>{
        getData() // Llama a la función de consumo una sola vez al inicio
    }, []) // Array vacío: garantiza que no se haga un loop infinito de llamadas a la API

  return (
    <pre>
      {JSON.stringify(data,null,2)}
    </pre>
  )
}

export default ConsumoAPI
