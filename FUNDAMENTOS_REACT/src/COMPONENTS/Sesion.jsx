import React, {useState} from 'react'
import Login from './Login'
import LogOut from './LogOut'

const Sesion = () => {
    
    const [isLoggedIn, setIsLoggedIn] = useState (false)

  return (
    <div>

      {/* Si isLoggedIn es true, renderiza Logout; si no, Login*/}
      {isLoggedIn ? <LogOut/> : <Login/>} 

      {/* se usa la negación (!) para invertir el estado al hacer clic (true <-> false)*/}
      <button
        onClick={()=>setIsLoggedIn(!isLoggedIn)} 
      >{isLoggedIn ? 'Cerrar Sesión' : 'Iniciar Sesión' }</button>
    </div>
  )
}

export default Sesion
