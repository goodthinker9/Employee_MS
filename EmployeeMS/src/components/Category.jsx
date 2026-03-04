import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

function Category() {

  const [category,setCategory]=useState([])
  useEffect(()=>{
    axios.get("http://localhost:3001/auth/category")
    .then(result=>{
    if(result.data.Status){
      setCategory(result.data.Result)
    }else{
      alert(result.data.Error)
    }
    }).catch(err => console.log(err))
  },[])
  return (
    <div className='px-5 mt-3'>
       <div className='d-flex justify-content-center'>
        <h3>category list</h3>
       </div>
       <Link to='/dashbord/add_category' className='btn btn-success'>add Category</Link>
       <div className='mt-3'>
        <table className='table'>
          <thead>
            <tr>
              <th>Name</th>
            </tr>
          </thead>
          <tbody>
            {
              category.map(c=>(
                <tr>
                  <td>
                    {c.name}
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
       </div>
    </div>
  )
}

export default Category