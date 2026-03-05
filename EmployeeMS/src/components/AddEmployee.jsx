import React from 'react'
import './style.css'
import { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function AddEmployee() {
    const [employee, setEmployee] = useState({
        name: '',
        email: '',
        password: '',
        salary: '',
        address: '',
        category_id: '',
        image: ''
    })
    const [category, setCategory] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        axios.get("http://localhost:3001/auth/category")
            .then(result => {
                if (result.data.Status) {
                    setCategory(result.data.Result)
                } else {
                    alert(result.data.Error)
                }
            }).catch(err => console.log(err))
    }, [])

    const handleSubmit = (e) => {
        e.preventDefault()
        const formData = new FormData()
        formData.append('name', employee.name)
        formData.append('email', employee.email)
        formData.append('password', employee.password)
        formData.append('salary', employee.salary)
        formData.append('address', employee.address)
        formData.append('image', employee.image)
        formData.append('category_id', employee.category_id)

        axios.post('http://localhost:3001/auth/add_employee', formData)
            .then(result => {
                if (result.data.Status) {
                    navigate('/dashbord/employee')
                } else {
                    alert(result.data.Error)
                }
            })
            .catch(err => console.log(err))
    }

    return (
        <div className='d-flex justify-content-center align-items-center vh-100 addEmployeePage'>
            <div className='p-3 rounded addEmployeeForm'>
                <h2>Add Employee</h2>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="name"><strong>Name:</strong></label>
                        <input type="text" name='name' autoComplete='off' placeholder='Enter Name' onChange={(e) => {
                            setEmployee({ ...employee, name: e.target.value })
                        }} className='form-control rounded-0' />
                    </div>
                    <div>
                        <label htmlFor="email"><strong>Email:</strong></label>
                        <input type="email" name='email' autoComplete='off' placeholder='Enter Email' onChange={(e) => {
                            setEmployee({ ...employee, email: e.target.value })
                        }} className='form-control rounded-0' />
                    </div>
                    <div>
                        <label htmlFor="password"><strong>Password:</strong></label>
                        <input type="password" name='password' autoComplete='off' placeholder='Enter Password' onChange={(e) => {
                            setEmployee({ ...employee, password: e.target.value })
                        }} className='form-control rounded-0' />
                    </div>
                    <div>
                        <label htmlFor="salary"><strong>Salary:</strong></label>
                        <input type="text" name='salary' autoComplete='off' placeholder='Enter Salary' onChange={(e) => {
                            setEmployee({ ...employee, salary: e.target.value })
                        }} className='form-control rounded-0' />
                    </div>
                    <div>
                        <label htmlFor="address"><strong>Address:</strong></label>
                        <input type="text" name='address' autoComplete='off' placeholder='Enter Address' onChange={(e) => {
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
                    <div>
                        <label htmlFor="image"><strong>Select Image:</strong></label>
                        <input type="file" 
                        id='inputGroupFile01'
                        name='image' onChange={(e) => {
                            setEmployee({ ...employee, image: e.target.files[0] })
                        }} className='form-control rounded-0' />
                    </div>
                    <button className='btn btn-success w-100 rounded-0 mb-2 mt-3'>Add Employee</button>
                </form>
            </div>
        </div>
    )
}

export default AddEmployee
