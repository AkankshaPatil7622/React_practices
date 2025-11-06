import React, { useState } from 'react'

function LoginLogout29sept() {
    const [status, setStatus] = useState(true);

  return (
   <>
   {
    status ? <p style={{color:"green"}}>Welcome user, you are logged in</p> : <p style={{color:"red"}}>You are logged out..please login</p>
   }
   <button className='btn btn-primary' onClick={()=>setStatus(!status)}>{status ? "Login" : "Logout"}</button>
   </>
  )
}

export default LoginLogout29sept
