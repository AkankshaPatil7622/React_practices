import React from 'react'
import { Link } from 'react-router-dom';

function Studentsd() {
    const students = [
  { studno: 1, stname: "Amit Sharma", age: 20, city: "Pune" },
  { studno: 2, stname: "Sneha Patil", age: 21, city: "Mumbai" },
  { studno: 3, stname: "Rahul Deshmukh", age: 19, city: "Nagpur" },
  { studno: 4, stname: "Priya Kulkarni", age: 22, city: "Nashik" },
  { studno: 5, stname: "Karan Jadhav", age: 23, city: "Kolhapur" },
  { studno: 6, stname: "Neha Joshi", age: 20, city: "Mumbai" },
  { studno: 7, stname: "Ravi Pawar", age: 21, city: "Satara" },
  { studno: 8, stname: "Meena More", age: 19, city: "Sangli" },
  { studno: 9, stname: "Arjun Bhosale", age: 22, city: "Mumbai" },
  { studno: 10, stname: "Pooja Naik", age: 20, city: "Thane" }
];

  return (
   <>
   
   {
    students.map((e)=>{
        return(
            <>
            <p>{e.studno}<Link to={`${e.studno}`} >View student</Link></p>
            </>
        )
    })
   }
   </>
  )
}

export default Studentsd
