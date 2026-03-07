import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

function EditEmployee() {

    const {id}=useParams()
        const [employee, setEmployee] = useState({
            name: '',
            email: '',
            password: '',
            salary: '',
            address: '',
            category_id: '',
            image: ''
        })
const [category,setCategory]=useState([])
const navigate=useNavigate()

  useEffect(()=>{
    axios.get("http://localhost:3001/auth/category")
    .then(result=>{
    if(result.data.Status){
      setCategory(result.data.Result)
    }else{
      alert(result.data.Error)
    }
    }).catch(err => console.log(err))

axios.get("http://localhost:3001/auth/employee/" + id)
    .then(result=>{
    setEmployee({
        ...employee,
        name:result.data.Result[0].name,
        email:result.data.Result[0].email,
        address:result.data.Result[0].address,
        salary:result.data.Result[0].salary,
        category_id:result.data.Result[0].category_id,

    })
    }).catch(err => console.log(err))
  },[])

const handleSubmit=(e)=>{
    e.preventDefault()

    axios.put("http://localhost:3001/auth/edit_employee/" + id,employee).then(result=>{
        if(result.data.Status){
            navigate('/dashbord/employee')
        }else{
            alert(result.data.Error)
        }
    }).catch(err => console.log(err))
}

  return (
    <div className='d-flex justify-content-center align-items-center vh-100 addEmployeePage'>
            <div className='p-3 rounded addEmployeeForm'>
                <h2>Edit Employee</h2>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="name"><strong>Name:</strong></label>
                        <input type="text" name='name' autoComplete='off' placeholder='Enter Name'
                        value={employee.name}
                        onChange={(e) => {
                            setEmployee({ ...employee, name: e.target.value })
                        }} className='form-control rounded-0' />
                    </div>
                    <div>
                        <label htmlFor="email"><strong>Email:</strong></label>
                        <input type="email" name='email' autoComplete='off' placeholder='Enter Email' 
                        value={employee.email}
                        onChange={(e) => {
                            setEmployee({ ...employee, email: e.target.value })
                        }} className='form-control rounded-0' />
                    </div>
                   <div className="col-12"></div>
                    <div>
                        <label htmlFor="salary"><strong>Salary:</strong></label>
                        <input type="text" name='salary' autoComplete='off' placeholder='Enter Salary'
                        value={employee.salary}
                        onChange={(e) => {
                            setEmployee({ ...employee, salary: e.target.value })
                        }} className='form-control rounded-0' />
                    </div>
                    <div>
                        <label htmlFor="address"><strong>Address:</strong></label>
                        <input type="text" name='address' autoComplete='off' placeholder='Enter Address' 
                        value={employee.address}
                        onChange={(e) => {
                            setEmployee({ ...employee, address: e.target.value })
                        }} className='form-control rounded-0' />
                    </div>
                    <div>
                        <label htmlFor="category"><strong>Category:</strong></label>
                        <select name='category' onChange={(e) => {
                            setEmployee({ ...employee, category_id: e.target.value })
                        }} className='form-control rounded-0'>
                            <option value="">Select Category</option>
                            {category.map(c => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </div>
                    <button className='btn btn-success w-100 rounded-0 mb-2 mt-3'>Edit Employee</button>
                </form>
            </div>
        </div>
  )
}

export default EditEmployee