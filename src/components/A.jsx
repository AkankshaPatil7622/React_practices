import React from 'react'
import B from './B'

function A(props) {
    let test = {
        m1 : 34,
        m2 : 89
    }
  return (
    <div>
      A component

      <p>your name :- {props.uname}</p>
      <p>age :- {props.age}</p>
      <p>city :- {props.city}</p>
      <hr />
      

    </div>
  )
}

export default A
