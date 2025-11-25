import React from 'react'

export const Interest = ({data, setData}) => {
    const handleChange = (e) => {
        const value = e.target.value;
        const checked = e.target.checked;
        if (checked) {
            //need to push inside interest array
            setData({...data, interest: [...data.interest, value]})
            console.log(data);
        }
        else {
            setData({...data, interest: [...data.interest.filter((i) => i != value)]})
        }
        
    }
  return (
    <div className='flex '>
        <label>javascript</label>
        <input value={"javascript"} checked={data.interest.includes("javascript")} onChange={handleChange} type='checkbox'></input>

        <label>typeScript</label>
        <input value={'typescript'} onChange={handleChange} checked={data.interest.includes('typescript')} type='checkbox'></input>

        <label>java</label>
        <input value='java' checked={data.interest.includes('java')} onChange={handleChange} type='checkbox'></input>
    </div>
  )
}

export default Interest