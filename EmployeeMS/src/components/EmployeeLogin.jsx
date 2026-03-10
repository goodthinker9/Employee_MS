import React from 'react'
import './style.css'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function EmployeeLogin() {
 const[value,setValue]=useState({
        email:'',
        password:''
    })
    const [error,setError]=useState(null);
const navigate=useNavigate();
axios.defaults.withCredentials=true;
    const handelSubmit=(e)=>{
        e.preventDefault();
        axios.post('http://localhost:3001/employee/employee_login',value)
        .then(result => {
            if(result.data.loginStatus){
             localStorage.setItem("valid",true)
            navigate("/employee_detail/" + result.data.id)
         }else{
         setError(result.data.Error)
         }
            
        })
        .catch(error => console.log(error))
    }
  return (
    <div className='d-flex justify-content-center align-items-center vh-100 loginPage'>
        <div className='p-3 rounded w-25 border loginForm '>
            <div className="text-warning">
                {error && error}
            </div>
            <h2>Login page</h2>
            <form action="" onSubmit={handelSubmit}>
                <div>
                    <label htmlFor="email"><strong>email:</strong></label>
                    <input type="email" name='email' autoComplete='off' placeholder='enter email' onChange ={(e)=>{
                        setValue({...value,email:e.target.value})
                    }}className='form-control rounded-0'/>
                </div>
                <div>
                    <label htmlFor="password"><strong>password:</strong></label>
                    <input type="password" name='password'  placeholder='enter password' 
                    onChange ={(e)=>{
                        setValue({...value,password:e.target.value})
                    }}
                    className='form-control rounded-0'/>
               </div>
               <button className='btn btn-success w-100 rounded-0 mb-2'>log in</button>
               <div className='mb-1'>
                    <input type="checkbox" name='tick'  id='tick' className='me-2'/>
                    <label htmlFor="password">You are Agree with terms & condition</label>
               </div>
            </form>
        </div>
    </div>
  )
}

export default EmployeeLogin