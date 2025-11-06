import React, { useState } from 'react'
    let interval;
function Counter() {
    const [count, setCount] = useState(0);
    let curTime = new Date().toLocaleTimeString();


    const [ctime,setCTime] = useState(curTime)
    function increaseCount(){
        if(count < 10){
            setCount(count+1);
        }
        else{
            alert("limit reached..");
            setCount(0);
        }
    }

    function decreaseCount(){
        if(count>0){
            setCount(count-1);

        }
        else{
            alert("you cant decrease the counter now..");
            setCount(0);
        }

    }

    function timeHandler(){
        setInterval(()=>{
           interval = curTime = new Date().toLocaleTimeString();
            setCTime(curTime);
        },1000)
    }
    function stopTime(){
        clearInterval(interval);
    }
  return (
    <>
    <div>
    <h2 className='text-center'>Count Handler</h2>
    <button className='btn btn-primary' onClick={increaseCount}>Increase counter</button>&nbsp;&nbsp;
    <button className='btn btn-success' onClick={decreaseCount}>Decrease counter</button>&nbsp;&nbsp;
    <button className='btn btn-danger' onClick={timeHandler}>start time</button>&nbsp;&nbsp;
    <button className='btn btn-warning' onClick={stopTime}>Stop time</button>
    <br />
    <br />
    <h3>Counter :- {count}</h3>
    <br />
    <br />
     <h4>{ctime}</h4>
    <br />
    </div>
    </>
  )
}

export default Counter
