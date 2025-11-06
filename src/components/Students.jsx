import React from 'react'
import { Link } from 'react-router-dom'

function Students() {
  return (
    <>
    <Link to="signup" className='nav-link'>Student sign up</Link>
    <Link to="login"className='nav-link' >Student login</Link>
    <Link to="details" className='nav-link'>Student details</Link>
    </>
  )
}

export default Students
