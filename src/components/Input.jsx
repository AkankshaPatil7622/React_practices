import React, { useState } from 'react'

function Input() {
    const [txt,setText] = useState("");

    function inputHandler(e){
        setText(e.target.value);
    }
  return (
    <>
  <form>
    <input type="text" placeholder='user name'  onChange={inputHandler}/>
    <input type="submit"/>
  </form>
    <p>{txt}</p>
    </>
  )
}

export default Input
