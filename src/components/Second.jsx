import React from "react";

function Second(){
let name = "Akanksha Vinod Patil";
let age = 23;
let Address = "Tavandi";
let CollegeName = "SGMCOE"

let st = {
    color : 'purple',
    fontSize : '25px',
    textAlign : 'center'
}
    return(
        <>
        <h2 style={{color : 'orange',textAlign : 'center',fontSize : '40px'}}>Student Details</h2>
        <p style={st}>Name :- {name}</p>
        <p style={st}>Age :- {age}</p>
        <p style={st}>Address :- {Address}</p>
        <p style={st}>College Name :- {CollegeName}</p>
        </>
    )
}

export default Second