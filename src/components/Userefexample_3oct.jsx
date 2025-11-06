import React, { useRef } from 'react'

function Userefexample_3oct() {

    const paraRef = useRef();
    const inputRef = useRef();
    function inputHandler(){
        inputRef.current.focus();
        inputRef.current.placeholder = "enter password"
        inputRef.current.value = "akanksha7622"
    }
    function changeStyle(){
        paraRef.current.style.color = "red"
        paraRef.current.style.fontSize = "40px"
    }

    function changeText(){
        paraRef.current.innerText = "Hello Akanksha"
    }
  return (
    <>
    <input type="text" ref={inputRef} placeholder='Enter username'/><button onClick={inputHandler}>get focus</button>
    <p ref={paraRef}>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Facilis magnam, eveniet similique, sunt soluta error mollitia, quam pariatur nisi maxime voluptatum laboriosam iusto! Doloribus facere aliquid ut voluptatibus, quidem laborum!</p>

    <button onClick={changeStyle}>Change style</button>
    <button onClick={changeText}>Change text</button>
    </>
  )
}

export default Userefexample_3oct
