import React, { useState } from 'react'

function Formvalidation30sept() {
    const [uname,setUname] = useState();
    const [mobile, setMobile] = useState();
    const [uerr, setUErr] = useState(false);
    const [merr, setMErr] = useState(false);
    const [pass, setPass] = useState();
    const [cpass, setCpass] = useState();
    const [passerr, setPassErr] = useState(false);
    const [confErr, setConfErr] = useState();

    const mobilePattern = /^[6-9]\d{9}$/;
    const passPattern = /^[a-zA-Z@#$%&]{8}$/

    function inputHandler(e){
        let value = e.target.value;
        if(value.length<4){
            setUErr(true);
        }
        else {
            setUErr(false);
        }
    }

    function mobileHandler(e){
        setMobile(e.target.value);
        if(!mobilePattern.test(e.target.value)){
            setMErr(true);
        }
        else{
            setMErr(false)
        }
    }

    function confirmPass(e){
        let cp = e.target.value;
        if(cp != pass){
            setConfErr(true)
        }
        else{
            setConfErr(false);
            
        }
    }
  return (
    <>
    <form>
    <div>Username</div>
    <input type="text" onChange={inputHandler} required/><br />
    {uerr && <span className='text-danger'>username should be atleast 4 characters</span>}

    <br /><br />
    <div>Mobile number</div>
    <input type="text" onChange={mobileHandler}/><br />
    {merr ? <span className='text-danger'>Please enter valid mobile number</span> : <span className='text-success'>Mobile No. :- +91{mobile}</span>}
    <br /><br />

    <div>Password</div>
    <input type="text" onChange={(e)=>setPass(e.target.value)} /><br />
    <br /><br />

    <div>Confirm Password</div>
    <input type="text" onChange={confirmPass} /><br />
    {confErr && <span className='text-danger'>Password not matching</span>}
<br /><br />

<input type="submit" />
    </form>
    </>
  )
}

export default Formvalidation30sept
