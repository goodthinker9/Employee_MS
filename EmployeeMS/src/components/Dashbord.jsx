import React from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
function Dashbord() {
    const navigate =useNavigate()
    axios.defaults.withCredentials=true
    const handleLogout =()=>{
       axios.get('http://localhost:3001/auth/Logout')
       .then(result =>{
        if(result.data.Status){
            localStorage.removeItem("valid")
            navigate('/')
        }
       })
    }
  return (
    <div className='container-fluid vh-100'>
        <div className='row flex-nowrap vh-100'>
            {/* Sidebar */}
            <div className='col-auto col-md-3 col-xl-2 px-sm-2 px-0 bg-dark'>
                <div className='d-flex flex-column align-items-sm-start px-3 pt-2 text-white min-vh-100'>
                    {/* Logo/Brand */}
                    <Link to="/dashbord" className='d-flex align-items-center pb-4 mb-md-0 me-md-auto text-white text-decoration-none'>
                        <span className='fs-5 d-none d-sm-inline fw-bold'>CWC</span>
                        <span className='fs-5 d-sm-none fw-bold'>CWC</span>
                    </Link>
                    
                    {/* Navigation Links */}
                    <ul className='nav nav-pills flex-column mb-sm-auto mb-0 align-items-center align-items-sm-start' id='menu'>
                        <li className='nav-item w-100'>
                            <Link to="/dashbord" className='nav-link align-middle px-0 text-white'>
                                <i className='fs-4 bi-house'></i>
                                <span className='ms-1 d-none d-sm-inline'>Dashboard</span>
                            </Link>
                        </li>
                        <li className='nav-item w-100'>
                            <Link to="/dashbord/employee" className='nav-link align-middle px-0 text-white'>
                                <i className='fs-4 bi-people'></i>
                                <span className='ms-1 d-none d-sm-inline'>Manage Employee</span>
                            </Link>
                        </li>
                        <li className='nav-item w-100'>
                            <Link to="/dashbord/category" className='nav-link align-middle px-0 text-white'>
                                <i className='fs-4 bi-grid'></i>
                                <span className='ms-1 d-none d-sm-inline'>Category</span>
                            </Link>
                        </li>
                        <li className='nav-item w-100'>
                            <Link to="/dashbord/profile" className='nav-link align-middle px-0 text-white'>
                                <i className='fs-4 bi-person'></i>
                                <span className='ms-1 d-none d-sm-inline'>Profile</span>
                            </Link>
                        </li>
                        <li className='nav-item w-100' onClick={handleLogout}>
                            <Link to="/dashbord" className='nav-link align-middle px-0 text-white'>
                                <i className='fs-4 bi-box-arrow-right'></i>
                                <span className='ms-1 d-none d-sm-inline'>Logout</span>
                            </Link>
                        </li>
                    </ul>
                    
                    <hr />
                </div>
            </div>
            
            {/* Main Content Area */}
            <div className='col p-0 m-0'>
                <div className='p-2 d-flex justify-content-center shadow'>
                 <h4>Employee Management System</h4>
                </div>
                <Outlet/>
            </div>
        </div>
    </div>
  )
}

export default Dashbord
