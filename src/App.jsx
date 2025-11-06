import React, { createContext } from "react";
import './index.css'


import UseContext_7oct from "./components/useContext_7oct";
import { Route, Routes } from "react-router-dom";

import Homepage from "./components/8octAssignment/Homepage";
import Employee from "./components/8octAssignment/Employee";
import Students from "./components/Students";
import Signup from "./components/8octAssignment/Signup";
import Homee from "./components/9october/Homee";
import Studentsd from "./components/9october/Studentsd";
import UseMemoExample_29oct from './components/UseMemoExample_29oct';
const data = createContext();
const data1 = createContext();
function App(){
  
return(
  <>
<UseMemoExample_29oct />












 {/* 7 october
  <data.Provider value={name}>
    <data1.Provider value={age}>
      <UseContext_7oct />
    </data1.Provider>
  </data.Provider>*/}
    
  </>
)
}
export {data,data1}
export default App;