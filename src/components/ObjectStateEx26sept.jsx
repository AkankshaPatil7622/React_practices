import React, { useState } from 'react'

function ObjectStateEx26sept() {
    const [formData,setFormdata] = useState({
        uname : "john",
        email : "john@gmail.com",
        pass : 123
    })
    const [status, setStatus] = useState(false);

    function inputHandler(e){
        // setFormdata({...formData,email:"v@gmail.com"});
    }

    function updateHandler(e){
        e.preventDefault();
        setStatus(true);
        setFormdata({...formData,email:"v@gmail.com"});

    }
  return (
   <>
     <div className="container">
        <form className="form" onSubmit={updateHandler}>
          User name :-{" "}
          <input type="text" name="uname" onChange={inputHandler} />
          <br />
          Email :- <input type="text" name="email" onChange={inputHandler} />
          <br />
          Password :- <input type="text" name="pass" onChange={inputHandler} />
          <br />
          <br /> <input type="submit" value="Updatedata" onClick={updateHandler} />
        </form>

       
            <p>username :- {formData.uname}</p>
            <p>email :- {formData.email}</p>
            <p>password :- {formData.pass}</p>
        
      </div>
   </>
  )
}

export default ObjectStateEx26sept
