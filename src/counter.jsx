import {useState} from 'react'
export default function Counter(){
    const counterStyle = {
        border:'2px solid red' 
    }
    const[count,setCount] = useState(0)
    const handleAdd =()=>{
        const newCount = count + 1;
        setCount(newCount);
    }
    return(
        <div style={counterStyle}>
            <h3>count:{count} </h3>
            <button onClick ={handleAdd}>Add</button>
        </div>
    )
}