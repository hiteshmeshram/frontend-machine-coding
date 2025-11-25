import React from 'react'

export const Setting = ({data, setData}) => {
    const handleChange = (e) => {
        console.log(e.target.value)
        setData({...data, theme: e.target.value})
        console.log(data)
    }
  return (
    <div>
        <label>dark</label>
        <input type='radio' onChange={handleChange} name='theme' value={'dark'}></input>
        
        <label>light</label>
        <input type='radio' onChange={handleChange} name='theme' value={'light'}></input>
    </div>
  )
}
