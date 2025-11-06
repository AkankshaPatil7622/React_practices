import React from 'react'

function Marksheet({s}) {
    // let sum = 0;
    // let total = s.map((e)=>{
    //   sum =  e.m1+e.m2+e.m3
    // })

    let total;
  return (
   <>
   <h2 className='text-center'>Students Marksheet</h2>
   <table className='table table-bordered'>
    <thead>
        <tr>
            <th>ID</th>
            <th>Student Name</th>
            <th>M1</th>
            <th>M2</th>
            <th>M3</th>
            <th>Total</th>
            <th>Percentage</th>
            <th>Grade</th>
        </tr>
    </thead>
    <tbody>
    {
        s.map((s)=>{
            let total = s.m1+s.m2+s.m3
            let per = (total/3).toFixed(2)
            let grade;
           if(per > 70){
            grade = 'A'
           }
           else if(per > 60 && per <= 69){
            grade = 'B'
           }
           else if(per > 50 && per <= 59){
            grade = 'C'
           }
           else if(per >35 && per <= 49){
            grade = 'pass'
           }
           else {
            grade = 'fail'
           }
            return(
                <>
                <tr>
                    <td>{s.id}</td>
                    <td>{s.sname}</td>
                    <td>{s.m1}</td>
                    <td>{s.m2}</td>
                    <td>{s.m3}</td>
                    <td>{total}</td>
                    <td>{per}</td>
                    <td>{grade}</td>
                </tr>
                </>
            )
        })
    }
    </tbody>
   </table>
   </>
  )
}

export default Marksheet
