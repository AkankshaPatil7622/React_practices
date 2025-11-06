import React, { useState } from 'react'

function EventHandling() {
    const [data,setData] = useState("Hello");
    let count = 0;
    const clickevent = () =>{
        if(count%2 == 0){
            setData("Welcome");
            count = count + 1;
        }
        else{
            setData("Hello");
            count = count + 1;
        }
        
    }
  return (
   <>
   <h2>state and event handling</h2>
   <button className='btn btn-primary' onClick={clickevent}>click me</button>
   <h3>{data}</h3>
   </>
  )
}

export default EventHandling
