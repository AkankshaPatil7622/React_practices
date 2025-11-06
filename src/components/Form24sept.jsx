import React, { useState } from 'react'

function Form24sept() {
    const [status,setStatus] = useState(false);
    const [username,setUsername] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    
    function submitHandler(e){
        e.preventDefault();
        setStatus(true);
    }
  return (
    <>
    <div className='container mx-auto w-50 m-3'>
        <form className='form w-50' onSubmit={submitHandler}>
            <input type="text" placeholder='username' className='form-control' onChange={(e)=>setUsername(e.target.value)}/>
            <input type="email" placeholder='email' className='form-control' onChange={(e)=>setEmail(e.target.value)} />
            <input type="password" placeholder='password' className='form-control' onChange={(e)=>setPassword(e.target.value)} />
            <br />
            <input type="submit" />
        </form>

        {
            status && 
           (
            <>
            <p>username : {username}</p>
            <p>email : {email}</p>
            <p>password : {password}</p>
            </>
           )
        }
    </div>
    </>
  )
}

export default Form24sept
