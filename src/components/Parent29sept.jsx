import React, { useState } from 'react'
import Child29sept from './Child29sept'

function Parent29sept() {
    const [msg, setMsg] = useState("");
  const [status, setStatus] = useState("Login")
    const food = ["idli","dosa","uttappa"];
    const [msgg,setMsgg] = useState("You are logged in")

    function receiveMsg(m){
        setMsg(m)
    }

    function changeStatus(m){
      setStatus(m)
    }
  return (
    <div className='container'>
      {/* <Child29sept fun ={receiveMsg}/>

      <p>message from child :- {msg}</p> */}

      {/* {
        food.map((e)=><Child29sept f = {e}/>)
      } */}


    </div>
  )
}

export default Parent29sept
