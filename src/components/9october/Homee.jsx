import React, { useState } from 'react'
import { Link, Route, Routes, useNavigate } from 'react-router-dom'
import Studentsd from './Studentsd'
import ViewStude from './ViewStude'
function Homee() {
    const [search,setSearchTxt] = useState()
    const navigate = useNavigate();
    function submitHandler(e){
        e.preventDefault()
        navigate(`student/${search}`)
    }
  return (
    <>
    <nav class="navbar navbar-expand-lg navbar-light bg-light">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Navbar</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <Link className='nav-link' path="/">Employee</Link>
        </li>
       
        <li class="nav-item">
          <Link className='nav-link' to="student">Students</Link>
        </li>

        <li class="nav-item">
          <Link className='nav-link' path="product">Products</Link>
        </li>

        <li class="nav-item">
          <Link className='nav-link' path="employee">Services</Link>
        </li>
      </ul>
      <form class="d-flex" onSubmit={submitHandler}>
        <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search" onChange={(e)=>setSearchTxt(e.target.value)}></input>
        <button class="btn btn-outline-success" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>


<Routes>
 
      <Route path="student" element={<Studentsd/>}></Route>
    {/* <Route path='student/:id' element={<ViewStude/>}></Route> */}
    <Route path='student/:name' element={<ViewStude/>}></Route>
</Routes>
    </>
  )
}

export default Homee
