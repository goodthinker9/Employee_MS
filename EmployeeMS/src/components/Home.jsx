import React from 'react'
import { Link } from 'react-router-dom'
import './style.css'

function Home() {
  return (
    <div className='homePage'>
      <div className='welcomeSection'>
        <h1>Welcome to Employee Management System</h1>
        <p>Manage your employees and categories efficiently</p>
      </div>
      
      <div className='statsContainer'>
        <div className='statCard'>
          <div className='statIcon'>👥</div>
          <div className='statInfo'>
            <h3>Total Employees</h3>
            <p>125</p>
          </div>
        </div>
        
        <div className='statCard'>
          <div className='statIcon'>📂</div>
          <div className='statInfo'>
            <h3>Categories</h3>
            <p>8</p>
          </div>
        </div>
        
        <div className='statCard'>
          <div className='statIcon'>✅</div>
          <div className='statInfo'>
            <h3>Active</h3>
            <p>118</p>
          </div>
        </div>
        
        <div className='statCard'>
          <div className='statIcon'>⏰</div>
          <div className='statInfo'>
            <h3>On Leave</h3>
            <p>7</p>
          </div>
        </div>
      </div>
      
      <div className='quickActions'>
        <h2>Quick Actions</h2>
        <div className='actionButtons'>
          <Link to="/dashbord/add_employee" className='actionBtn addEmployeeBtn'>
            <span className='btnIcon'>➕</span>
            <span>Add Employee</span>
          </Link>
          <Link to="/dashbord/add_category" className='actionBtn addCategoryBtn'>
            <span className='btnIcon'>📁</span>
            <span>Add Category</span>
          </Link>
          <Link to="/dashbord/employee" className='actionBtn viewEmployeesBtn'>
            <span className='btnIcon'>👤</span>
            <span>View Employees</span>
          </Link>
          <Link to="/dashbord/category" className='actionBtn viewCategoriesBtn'>
            <span className='btnIcon'>📋</span>
            <span>View Categories</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Home

