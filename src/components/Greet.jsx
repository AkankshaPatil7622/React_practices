import React from "react";

function Greet(){
    let hours = new Date(2025,17,9,22).getHours();
    let greetMsg = "";
    let newStyle = {}
    if(hours >= 12 && hours <= 16){
        greetMsg = "Good Afternoon";
        newStyle.color = 'orange';
        newStyle.fontFamily = 'Times New Roman';
        newStyle.fontSize = '30px';
    }
    else if(hours >= 17 && hours <= 21){
        greetMsg = "Good Evening";
        newStyle.color = 'blue';
        newStyle.fontFamily = 'Calibri';
        newStyle.fontSize = '30px';
    }
    else if(hours >= 21 && hours <= 24){
        greetMsg = "Good Night";
        newStyle.color = 'black';
        newStyle.fontFamily = 'Times New Roman';
        newStyle.fontSize = '30px';
    }
    else {
         greetMsg = "Good Morning";
        newStyle.color = 'yellow';
        newStyle.fontFamily = 'Times New Roman';
        newStyle.fontSize = '30px';
    }
    return(
        <>
        <div className="c1">
        <h2 style={{textAlign: 'center',color : 'red'}}>Greet Application</h2>
        <hr />
        <p className="p1">Today's Date :- {new Date().toLocaleDateString()}</p>
        <p className="p1">Current Time :- {new Date().toLocaleTimeString()}</p>
        <br />
        <h3 style={{color : "greenyellow",textAlign : 'center'}}>Welcome Students,<span style={newStyle}>{greetMsg}</span></h3>

        </div>
        </>
    )
}

export default Greet;