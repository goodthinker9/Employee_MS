import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Employee() {

  const[employee,setEmployee]= useState([])
  const navigate=useNavigate
  useEffect(()=>{
    axios.get("http://localhost:3001/auth/employee")
    .then(result=>{
    if(result.data.Status){
      setEmployee(result.data.Result)
    }else{
      alert(result.data.Error)
    }
    }).catch(err => console.log(err))
  },[])

const handleDelete = (id)=>{
  axios.delete('http://localhost:3001/auth/delete_employee/' + id)
  .then(result => {
    if(result.data.Status){
      window.location.reload()
    }else{
      alert(result.data.Error)
    }
  })
  .catch(err => console.log(err))
}

  return (
    <div>
       <div className='px-5 mt-3'>
       <div className='d-flex justify-content-center'>
        <h3>Employee list</h3>
       </div>
       <Link to='/dashbord/add_employee' className='btn btn-success'>add Employee</Link>
    <div className='mt-3'>
        <table className='table'>
          <thead>
            <tr>
              <th>Name</th>
              <th>Image</th>
              <th>Email</th>
              <th>Address</th>
              <th>Salary</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {
              employee.map(e=>(
                <tr key={e.id}>
                  <td>
                    {e.name}
                  </td>
                   <td>
                   <img src={`http://localhost:3001/images/` +e.image} className='employee_image' />
                  </td>
                  <td>
                    {e.email}
                  </td>
                  <td>
                    {e.address}
                  </td>
                  <td>
                    {e.salary}
                  </td>
                  <td>
                    <Link to={`/dashbord/edit_employee/` +e.id} className='btn btn-info btn-sm me-2'>Edit</Link>
                    <button className='btn btn-warning btn-sm' onClick={()=>handleDelete(e.id)}>Delete</button>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
       </div>
    </div>
  </div>  
  )
}

export default Employee