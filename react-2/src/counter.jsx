import { useState } from "react"

export default function Counter(){
    const [count, setCount] = useState(0);
    const handlerAdd =()=> {
        console.log('passed');
        // setCount(2)
        const newCount = count+1;
        setCount(newCount);
    }
    const counterStyle = {
        border : "2px solid blue", padding :"20px", marginBottom: '10px'}
    return(
        <>
        <div style={counterStyle}>
                <h3>Count : {count}</h3>
               <button onClick={handlerAdd}>Add</button>
        </div>
        </>
    )
}