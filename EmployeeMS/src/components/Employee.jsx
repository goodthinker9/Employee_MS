import React from 'react'
import { Link } from 'react-router-dom'

function Employee() {
  return (
    <div>
       <div className='px-5 mt-3'>
       <div className='d-flex justify-content-center'>
        <h3>Employee list</h3>
       </div>
       <Link to='/dashbord/add_employee' className='btn btn-success'>add Employee</Link>
       <div className='mt-3'></div>
    </div>
  </div>  
  )
}

export default Employee