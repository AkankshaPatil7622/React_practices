import React, { memo } from 'react'

function Child29sept(props) {
  console.log("child component calling...")
  return (
    <div>
      {/* <button className='btn btn-primary' onClick={()=>props.fun("hello from child to parent component")}>Send data from child</button>

      <hr /> */}

      {/* <h2>I love {props.f}</h2> */}


    
    </div>
  )
}

export default memo(Child29sept);
