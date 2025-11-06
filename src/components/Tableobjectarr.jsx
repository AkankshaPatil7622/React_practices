import React from 'react'

function Tableobjectarr() {
    let objarr = [
        { id : 1,name : "A",age : 23},
        {id : 2, name : "B", age : 20},
        {id : 3,name : "c", age : 13}
    ]
  return (
   <>
   <div>
    <table>
        <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
        </tr>
       
            {
                objarr.map((e)=>{
                    return(
                        <>
                       <tr>
                        <td>{e.id}</td>
                       <td>{e.name}</td>
                       <td>{e.age}</td>
                       </tr>
                        </>
                    )
                })
            }
      
    </table>
   </div>
   
   </>
  )
}

export default Tableobjectarr
