import React from 'react'
import { Link } from 'react-router-dom'

function Category() {
  return (
    <div className='px-5 mt-3'>
       <div className='d-flex justify-content-center'>
        <h3>category list</h3>
       </div>
       <Link to='/dashbord/add_category' className='btn btn-success'>add Category</Link>
    </div>
  )
}

export default Category