import React from 'react'
import './style.css'
function Login() {
  return (
    <div className='d-flex justify-content-center align-aitems-center vh-1000 loginPage'>
        <div className='p-3 rounded w-25 border loginForm '>
            <h2>Login page</h2>
            <form action="">
                <div>
                    <label htmlFor="email"><strong>email:</strong></label>
                    <input type="email" name='email' autoComplete='off' placeholder='enter email' className='form-control rounded-0'/>
                </div>
                <div>
                    <label htmlFor="password"><strong>password:</strong></label>
                    <input type="password" name='password'  placeholder='enter password' className='form-control rounded-0'/>
               </div>
               <button className='btn btn-sucess w-100 rounded-0 mb-2'>log in</button>
               <div className='mb-1'>
                    <input type="checkbox" name='tick'  id='tick' className='me-2'/>
                    <label htmlFor="password">You are Agree with terms & condition</label>
               </div>
            </form>
        </div>
    </div>
  )
}

export default Login