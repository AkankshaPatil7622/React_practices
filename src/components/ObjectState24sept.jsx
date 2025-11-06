import React, { useState } from "react";

function ObjectState24sept() {
  const [formData, setFormdata] = useState({
    uname: "",
    email: "",
    pass: "",
  });

  const [status, setStatus] = useState(false);

  function inputHandler(e) {
    setFormdata({ ...formData,[e.target.name]:[e.target.value] });
  }

  function submitHandler(e) {
    e.preventDefault();
    setStatus(true);
  }

  return (
    <>
      <div className="container">
        <form className="form" onSubmit={submitHandler}>
          User name :-{" "}
          <input type="text" name="uname" onChange={inputHandler} />
          <br />
          Email :- <input type="text" name="email" onChange={inputHandler} />
          <br />
          Password :- <input type="text" name="pass" onChange={inputHandler} />
          <br />
          <br /> <input type="submit" onClick={submitHandler} />
        </form>

        {status && (
          <>
            <p>username :- {formData.uname}</p>
            <p>email :- {formData.email}</p>
            <p>password :- {formData.pass}</p>
          </>
        )}
      </div>
    </>
  );
}

export default ObjectState24sept;
