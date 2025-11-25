import { useState } from 'react'
import { Interest } from './Interest'
import { Profile } from "./Profile"
import { Setting } from "./Setting"

const config = [{
    name: "profile", 
    content: Profile
}, {
    name: "interest",
    content: Interest
}, {
    name: "settings",
    content: Setting
}]

export const TabComponent = () => {
    const [currentTab, setCurrentTab] = useState(0);
    const [data, setData] = useState({
        name: "",
        email: "",
        age: "",
        interest: [],
        theme: ""
    })

    const handlecurrentTab = (index) => {
        setCurrentTab(index);
    }

    const CurrentComponent = config[currentTab].content;

    return <div className="p-5">
        <div>
            {config.map((c, index) => <button key={index} onClick={()=>handlecurrentTab(index)} className="px-4 py-2 border border-1">{c.name}</button>)}
        </div>
        <div className='border max-w-2xl h-50 p-4'>
           
            <CurrentComponent data={data} setData={setData}/>
            
        </div>
        <div >
            {(currentTab > 0) && <button onClick={()=> setCurrentTab(prev => prev - 1)} className='m-4 border px-2 rounded-xl'>prev</button>}
            {(currentTab <= config.length -2) && <button onClick={()=> setCurrentTab(prev => prev + 1)} className='border px-2 rounded-xl'>next</button>}
            {(currentTab == config.length - 1) && <button  className='m-4 border px-2 rounded-xl'>submit</button>}
        </div>
    </div>
}