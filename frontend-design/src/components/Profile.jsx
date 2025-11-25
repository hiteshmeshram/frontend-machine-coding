
import React from 'react'

export const Profile = ({data, setData}) => {

    const handleDataChange = (e) => {
        const {name, value} = e.target;
        setData({...data, [name]: value})
    }
    
  return (
    <div className='flex flex-col p-4'>
        <label>Name: </label>
        <input type='text' name='name' value={data.name}  onChange={handleDataChange} placeholder='Enter your name'></input>

        
        <label>Age: </label>
        <input type='number' name="age" value={data.age} onChange={handleDataChange} placeholder='Enter your age'></input>

        
        <label>Email: </label>
        <input type='email' name='email' value={data.email} onChange={handleDataChange} placeholder='Enter your email'></input>
    </div>
  )
}
