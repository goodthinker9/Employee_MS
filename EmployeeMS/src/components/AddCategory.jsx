import axios from 'axios'
import React from 'react'
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import './style.css'

function AddCategory() {

    const [category,setCategory]=useState()
    const navigate=useNavigate()
    const handleSubmit=(e)=>{
        e.preventDefault()
        axios.post('http://localhost:3001/auth/add_category',{category})
        .then(result=>{
        if(result.data.Status){
          navigate('/dashbord/category')
        }else{
            alert(result.data.Error)
        }
        })
        .catch(err=>console.log(err))
    }
  return (
    <div className='addCategoryPage'>
        <div className='addCategoryForm'>
            <h2>Add Category</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="category"><strong>Category:</strong></label>
                    <input type="text" name='category' autoComplete='off' placeholder='Enter category' onChange ={(e)=>{
                        setCategory(e.target.value)
                    }} />
                </div>
               <button className='btn'>Add Category</button>
            </form>
        </div>
    </div>
  )
}

export default AddCategory
