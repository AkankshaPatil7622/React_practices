import React, { useContext } from 'react'
import {data,data1} from '../App';

function UseContext_7oct() {
    const n = useContext(data);
    const a = useContext(data1);
  return (
    <>
    <p>Your name : {n}</p>
    <p>Age : {a}</p>
    
    </>
  )
}

export default UseContext_7oct
