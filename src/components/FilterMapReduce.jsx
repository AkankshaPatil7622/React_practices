import React from "react";

function FilterMapReduce() {
  const employees = [
    {
      id: 1,
      name: "Akanksha",
      age: 24,
      city: "Bangalore",
      salary: 50000,
      department: "IT",
      gender: "Female",
    },
    {
      id: 2,
      name: "Rohit",
      age: 28,
      city: "Mumbai",
      salary: 60000,
      department: "HR",
      gender: "Male",
    },
    {
      id: 3,
      name: "Sneha",
      age: 26,
      city: "Hydrabad",
      salary: 55000,
      department: "Finance",
      gender: "Female",
    },
    {
      id: 4,
      name: "Karan",
      age: 30,
      city: "Bangalore",
      salary: 70000,
      department: "IT",
      gender: "Male",
    },
    {
      id: 5,
      name: "Priya",
      age: 25,
      city: "Chennai",
      salary: 52000,
      department: "Operation",
      gender: "Female",
    },
    {
      id: 6,
      name: "Amit",
      age: 32,
      city: "Bangalore",
      salary: 75000,
      department: "Finance",
      gender: "Male",
    },
    {
      id: 7,
      name: "Neha",
      age: 27,
      city: "Hydrabad",
      salary: 58000,
      department: "HR",
      gender: "Female",
    },
    {
      id: 8,
      name: "Vikram",
      age: 29,
      city: "Pune",
      salary: 62000,
      department: "IT",
      gender: "Male",
    },
    {
      id: 9,
      name: "Ritika",
      age: 24,
      city: "Mumbai",
      salary: 50000,
      department: "Operation",
      gender: "Female",
    },
    {
      id: 10,
      name: "Sahil",
      age: 31,
      city: "Hydrabad",
      salary: 68000,
      department: "Finance",
      gender: "Male",
    },
  ];

  let filteredArr = employees.filter((e) => e.department == "Finance");

  let empWithoutOperationDept = employees.filter(
    (e) => e.department != "Operation"
  );

  let femaleEmp = employees.filter((e)=>e.gender == 'Female')

  let empInBangalore = employees.filter((e)=>e.city == 'Bangalore')

  let greaterAge = employees.filter((e)=>e.age > 25)

  let cityHydrabad = employees.filter((e)=>e.city != 'Hydrabad')
let total;

  return (
    <>
      <div>
        <h2 className="text-primary container text-center">Filter map reduce</h2>
      </div>

      {filteredArr.length == 0 ? (
        <h2>Employee not found</h2>
      ) : (
        <table className="table table-bordered  w-75 mx-auto">
          <thead>
            <tr className="table-warning">
              <th>Name</th>
              <th>Age</th>
              <th>City</th>
              <th>Department</th>
            </tr>
          </thead>
          {filteredArr.map((e) => {
            return (
              <>
                <tbody>
                  <tr className="table-warning">
                    <td>{e.name}</td>
                    <td>{e.age}</td>
                    <td>{e.city}</td>
                    <td>{e.department}</td>
                  </tr>
                </tbody>
              </>
            );
          })}
        </table>
      )}

      <hr />

      <div className="container">
        <h4 className="text-center">
          Display all the employee in tabular format except the operation
          department
        </h4>
        <br />

        {empWithoutOperationDept.length == 0 ? (
          <h3>No data found</h3>
        ) : (
          <table className="table table-bordered  w-75 mx-auto">
            <thead>
              <tr className="table-primary">
                <th>Name</th>
                <th>Age</th>
                <th>City</th>
                <th>Department</th>
                <th>Salary</th>
                <th>Gender</th>
              </tr>
            </thead>
            {empWithoutOperationDept.map((e) => {
              return (
                <>
                  <tbody>
                    <tr className="table-primary">
                      <td>{e.name}</td>
                      <td>{e.age}</td>
                      <td>{e.city}</td>
                      <td>{e.department}</td>
                      <td>{e.salary}</td>
                      <td>{e.gender}</td>
                    </tr>
                  </tbody>
                </>
              );
            })}
          </table>
        )}
      </div>



      <hr />


       <div className="container">
        <h4 className="text-center">
         Count all female employees
        </h4>
        <br />

        {femaleEmp.length == 0 ? (
          <h3>No data found</h3>
        ) : (
          <table className="table table-bordered  w-75 mx-auto">
            <thead>
              <tr className="table-success">
                <th>Name</th>
                <th>Age</th>
                <th>City</th>
                <th>Department</th>
                <th>Salary</th>
                <th>Gender</th>
              </tr>
            </thead>
            {femaleEmp.map((e) => {
              return (
                <>
                  <tbody>
                    <tr className="table-success">
                      <td>{e.name}</td>
                      <td>{e.age}</td>
                      <td>{e.city}</td>
                      <td>{e.department}</td>
                      <td>{e.salary}</td>
                      <td>{e.gender}</td>
                    </tr>
                  </tbody>
                </>
              );
            })}
          </table>
        )}
      </div>


      <hr />


       <div className="container">
        <h4 className="text-center">
          Display all the employee in Bangalore
        </h4>
        <br />

        {empInBangalore.length == 0 ? (
          <h3>No data found</h3>
        ) : (
          <table className="table table-bordered  w-75 mx-auto">
            <thead>
              <tr className="table-danger">
                <th>Name</th>
                <th>Age</th>
                <th>City</th>
                <th>Department</th>
                <th>Salary</th>
              </tr>
            </thead>
            {empInBangalore.map((e) => {
              return (
                <>
                  <tbody>
                    <tr className="table-danger">
                      <td>{e.name}</td>
                      <td>{e.age}</td>
                      <td>{e.city}</td>
                      <td>{e.department}</td>
                      <td>{e.salary}</td>
                    </tr>
                  </tbody>
                </>
              );
            })}
          </table>
        )}
      </div>

      <hr />

       <div className="container">
        <h4 className="text-center">
          Display all the employee whose age is greater than 25
        </h4>
        <br />

        {greaterAge.length == 0 ? (
          <h3>No data found</h3>
        ) : (
          <table className="table table-bordered  w-75 mx-auto">
            <thead>
              <tr className="table-info">
                <th>Name</th>
                <th>Age</th>
                <th>City</th>
                <th>Department</th>
                <th>Salary</th>
                <th>Gender</th>
              </tr>
            </thead>
            {greaterAge.map((e) => {
              return (
                <>
                  <tbody>
                    <tr className="table-info">
                      <td>{e.name}</td>
                      <td>{e.age}</td>
                      <td>{e.city}</td>
                      <td>{e.department}</td>
                      <td>{e.salary}</td>
                      <td>{e.gender}</td>
                    </tr>
                  </tbody>
                </>
              );
            })}
          </table>
        )}
      </div>


<hr />


<div className="container">
    <h4 className="text-center">Sum of all salaries except the employees in the city Hydrabad</h4>

    
    {
        total = cityHydrabad.reduce((acc,e)=>acc+e.salary,0)
    }
    <h5 className="text-center">Total salary of all employess except hydrabad :-{total} </h5>
</div>
    </>
  );
}

export default FilterMapReduce;
