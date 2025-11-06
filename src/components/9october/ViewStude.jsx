import React from 'react'
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
function ViewStude() {
    const {id} = useParams()
    const {name} = useParams()
     const navigate = useNavigate()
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
  { studno: 10, stname: "Pooja Naik", age: 20, city: "Thane" }]


  let filtered = students.filter((e)=>e.studno==id)

  let filtbyname = students.filter((e)=>e.city == name)
  function clickHandle(){
   navigate(`student`)
  }
  return (
    <>
    <p>student number : {id}</p>
    {/* {
        filtered.map((e)=>{
           return(
        
            <>
             <p>{e.stname} {e.age} {e.city}</p>
            </>
           )
        })
    } */}

    {
        filtbyname.map((e)=>{
            return(
                <>
                <p>student no. : {e.studno}</p>
                <p>student name :{e.stname}</p>
                <p>student age :{e.age}</p>
                <p>student city : {e.city}</p>
                <hr />
                </>
            )
        })
    }

    <button className='btn btn-success' onClick={clickHandle}>Back to student details</button>
    </>
  )
}

export default ViewStude
