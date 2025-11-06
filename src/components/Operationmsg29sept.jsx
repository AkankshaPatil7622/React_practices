import React, { useState } from 'react'

function Operationmsg29sept() {
    const [status, setStatus] = useState('pending')

    function changeStatus(){
        switch(status){
            case 'success': 
            return <p>Operation was successful</p>;
            case 'error':
            return <p>Something went wrong</p>;
            default :
            return <p>Operation is pending</p>;
        }
    }
  return (
   <>
   {changeStatus()}
   <button className='btn btn-success' onClick={()=>setStatus('success')}>set status</button>&nbsp;&nbsp;
   <button className='btn btn-success' onClick={()=>setStatus('error')}>set error</button>

   </>
  )
}

export default Operationmsg29sept
