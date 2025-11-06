import React, { useEffect, useState } from 'react'

function UseEffectEx_3oct() {
    const [count,setCount] = useState(0);
    const [data, setData] = useState(10);

    useEffect(()=>{
        console.log("component mounted..");
        return ()=>{                    // clean up 
            console.log("component unmounted...");    
        }
    },[])
  return (
    <>
    <div className='container my-5'>
        <button className='btn btn-primary' onClick={()=>setCount(count+1)}>Increase count</button>&nbsp;&nbsp;
        <button className='btn btn-success' onClick={()=>setData(data+1)}>Increase Data</button>
        <p>Count - {count}</p>
        <p>Data - {data}</p>
    </div>
    </>
  )
}

export default UseEffectEx_3oct
