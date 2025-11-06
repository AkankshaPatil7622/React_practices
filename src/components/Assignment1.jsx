import React, { useState } from 'react'

function Assignment1() {
    const [result, setResult] = useState(0);
    
    let num1 = 10;
    let num2 = 20;

    function add(){
        setResult(num1+num2);
    }
    function sub(){
        setResult(num1-num2);
    }
    function mult(){
        setResult(num1*num2);
    }
    function div(){
        setResult(num1/num2);
    }
  return (
    <>
    <div className='container my-2 ' >
        <button className='btn btn-primary' onClick={add}>Addition</button>&nbsp;&nbsp;
        <button className='btn btn-primary' onClick={sub}>Subtraction</button>&nbsp;
        <button className='btn btn-primary' onClick={mult}>Multiplication</button>&nbsp;
        <button className='btn btn-primary' onClick={div}>Division</button>

        <h5>Number 1 :- {num1}</h5>
        <h5>Number 2 :- {num2}</h5>
        <h5>Result :- {result}</h5>
    </div>
    
    </>
  )
}

export default Assignment1
