import React, { useState } from 'react'

function Assignment3_24sept() {
    const [num, setNum] = useState(0);
    const [result, setResult] = useState(0);
    const [iswhole, setIsWhole] = useState(false);
    const [msg, setMsg] = useState("");

    function fact(){
        let fact = 1
        for(let i = 1; i <= num; i++){
            fact *=  i
        }
        setResult(fact);
    }

    function squareRt(){
       let sq;
       let found;
       for(let i = 1; i <= num; i++){
        let n = i * i;
        if(n == num){
            found = true
            break;
        }


        if(found){
            setIsWhole(true)
            sq  = Math.sqrt(num);
            setMsg(sq)
        }
        else{
            setIsWhole(false);
            setMsg("Not found")
        }
       }
      

    }
  return (
    <>
    <div className='container w-75'>

        <input type="text" name="num" className='form-control w-50' onChange={(e)=>setNum(e.target.value)}/>
        <br /><br />
        <button className='btn btn-warning' onClick={fact}>Factorial</button>&nbsp;&nbsp;
        <button className='btn btn-warning' onClick={squareRt}>Square root</button>
        <br /><br />
        <h5>Factorial : {result}</h5>
        { iswhole ? <h5>Sqare root : {msg}</h5> : <h5>Sqare root : {msg}</h5>}
    </div>
    </>
  )
}

export default Assignment3_24sept
