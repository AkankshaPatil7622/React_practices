import React, { useState } from 'react'

function ObjectStateEx2_26sept() {
    const [formData,setFormdata] = useState({
        uname:"",
        age:"",
        salary:""
    })

    function inputHandler(e){
        setFormdata({...formData,[e.target.name]:[e.target.value]})
    }

    function incAge(e){
        e.preventDefault();
        setFormdata({...formData,age:Number(formData.age)+1})
    }

    function decAge(e){
        e.preventDefault();
        setFormdata({...formData,age:Number(formData.age)-1})
    }

   

  return (
    <>
      <div className="container">
        <form className="form">
          person name :-
          <input type="text" name="uname" onChange={inputHandler} />
          <br />
          age :- <input type="text" name="age" onChange={inputHandler} />
          <br />
          salary :- <input type="text" name="salary" onChange={inputHandler} />
          <br />
          <br />
           <button  onClick={incAge}>increase age</button> &nbsp;&nbsp;
           <button  onClick={decAge}>decrease age</button>

        </form>

       
            <p>name :- {formData.uname}</p>
            <p>age :- {formData.age}</p>
            <p>salary :- {formData.salary}</p>
        
      </div>
    </>
  )
}

export default ObjectStateEx2_26sept
