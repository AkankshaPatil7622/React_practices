import React from 'react'
import A from './A'

function B({c,u}) {
  return (
    <>
    <p>All courses :-</p>
    <ul>
        {
            c.map((e)=>{
                return(
                    <>
                    <li>{e}</li>
                    </>
                )
            })
        }
    </ul>
<hr />

<p>All users</p>
{
    u.map((e)=>{
        return(
            <>
            <p>user id :{e.id}</p>
            <p>{e.name}</p>
            <p>{e.email}</p>
            <hr />
            </>
        )
    })
}

    </>
  )
}

export default B
