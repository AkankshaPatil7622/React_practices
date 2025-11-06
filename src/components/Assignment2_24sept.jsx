import React, { useState } from 'react'

function Assignment2_24sept() {

    const [num1, setNum1] = useState(0);
    const [num2, setNum2] = useState(0);
   const [result, setResult] = useState(0);

//    const add
    function add(){
        setResult(Number(num1)+Number(num2));
    }

    function sub(){
        setResult(num1-num2);
    }

    function mul(){
        setResult(num1*num2);
    }

    function div(){
        setResult(num1/num2);
    }
  return (
    <>
    <div className='container mx-auto w-75 m-3'>
        <form className='form w-75' onSubmit={(e)=>e.preventDefault()}>
            <input type="text" placeholder='Number 1' name='num1' className='form-control' onChange={(e)=>setNum1(e.target.value)}/>
            <input type="text" placeholder='Number 2' name='num2' className='form-control' onChange={(e)=>setNum2(e.target.value)} />
           
            <br />
            <button className='btn btn-primary' onClick={add}>Addition</button>&nbsp;&nbsp;
            <button className='btn btn-primary' onClick={sub}>Subtraction</button>&nbsp;&nbsp;
            <button className='btn btn-primary' onClick={mul}>multiplication</button>&nbsp;&nbsp;
            <button className='btn btn-primary' onClick={div}>Division</button>
        </form>

<br />
        <h5>Result : {result}</h5>
        
       
    </div>
    </>
  )
}

export default Assignment2_24sept
