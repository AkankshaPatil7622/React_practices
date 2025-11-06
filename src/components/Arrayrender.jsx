import React from 'react'

const Arrayrender = () => {
    let arr = ["Python","Javasript","ReactJS","NodeJS","MongoDB"];
  return (
    <>
    <div>
        <ul>
            {
                arr.map((e)=>{
                    if(e.length > 6){
                        return(
                        <>
                        <li>{e}</li>
                        </>
                    )
                    }
                    
                })
            }
        </ul>
    </div>
    </>
  )
}

export default Arrayrender
