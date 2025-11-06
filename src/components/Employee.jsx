import React from 'react'

function Employee() {
    let employee = [
         {
        empid: 101,
        ename: "Akanksha Patil",
        salary: 50000,
        deptno: 1,
        role: "Developer"
    },
    {
        empid: 102,
        ename: "Vedika Patil",
        salary: 60000,
        deptno: 5,
        role: "Tester"
    },
    {
        empid: 103,
        ename: "Shlok Patil",
        salary: 55000,
        deptno: 10,
        role: "Manager"
    },
    {
        empid: 104,
        ename: "Sanika Patil",
        salary: 70000,
        deptno: 30,
        role: "Analyst"
    },
    {
        empid: 105,
        ename: "Ishwari Patil",
        salary: 48000,
        deptno: 20,
        role: "Support"
    }
    ]
  return (
    <>
    <div>
        <h2>Display whole object array</h2>
        <table border={2} cellPadding={5}>
            <tr>
                <th>Employee ID</th>
                <th>Name</th>
                <th>Salary</th>
                <th>Dept No.</th>
                <th>Role</th>
            </tr>
            {
                employee.map((e)=>{
                    return(
                        <>
                        <tr>
                            <td>{e.empid}</td>
                            <td>{e.ename}</td>
                            <td>{e.salary}</td>
                            <td>{e.deptno}</td>
                            <td>{e.role}</td>

                        </tr>
                        </>
                    )
                })
            }
        </table>
    </div>
    <hr />
    <div>
          <h2>Display employees whose salary is higher than 50000</h2>
        <table border={2} cellPadding={5}>
            <tr>
                <th>Employee ID</th>
                <th>Name</th>
                <th>Salary</th>
                <th>Dept No.</th>
                <th>Role</th>
            </tr>
            {
                employee.map((e)=>{
                    if(e.salary > 50000){
                         return(
                        <>
                        <tr>
                            <td>{e.empid}</td>
                            <td>{e.ename}</td>
                            <td>{e.salary}</td>
                            <td>{e.deptno}</td>
                            <td>{e.role}</td>

                        </tr>
                        </>
                    )
                    }
                   
                })
            }
        </table>
    </div>

    <hr />
     <div>
          <h2>Display employee whose role is Manager</h2>
        <table border={2} cellPadding={5}>
            <tr>
                <th>Employee ID</th>
                <th>Name</th>
                <th>Salary</th>
                <th>Dept No.</th>
                <th>Role</th>
            </tr>
            {
                employee.map((e)=>{
                    if(e.role == 'Manager'){
                         return(
                        <>
                        <tr>
                            <td>{e.empid}</td>
                            <td>{e.ename}</td>
                            <td>{e.salary}</td>
                            <td>{e.deptno}</td>
                            <td>{e.role}</td>

                        </tr>
                        </>
                    )
                    }
                   
                })
            }
        </table>
    </div>
    </>
  )
}

export default Employee
