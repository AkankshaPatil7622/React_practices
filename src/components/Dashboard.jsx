import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function Dashboard() {
  return (
   <>
    <Link to="user">User component</Link>
    <Link to="admin">Admin component</Link>

      <Outlet></Outlet>
   </>
     
    

  )
}

export default Dashboard
