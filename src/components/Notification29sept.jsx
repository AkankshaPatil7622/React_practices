import React, { useState } from 'react'

function Notification29sept() {
    const [status, setStatus] = useState(true);

  return (
   <>
   {status && <p>You have a new notification..</p>}
   <br /><br />
   <button onClick={()=>setStatus(!status)} className='btn btn-primary'>Clear notifications</button>
   </>
  )
}

export default Notification29sept
