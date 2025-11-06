import React, { useState } from 'react'
import Guest from './Guest';
import User from './User';

function ConditionalRender29_sept() {
  const [status, setStatus] = useState(true)
  
  if(status){
    return <Guest />
  }
  else {
    return <User />
  }
}

export default ConditionalRender29_sept
