import Counter from './counter'
import Batsman from './batsman'
import './App.css'

function App() {
  
 function handlerClick(){
  alert ('I am clicked')
 }

 const handlerClick3 = ()=>{
    alert('YEahoo clicked 3rd time')
  }

  const handlerAdd5 =(num)=> {
    const newNum = num + 5;
    alert(newNum)

  }
  return (
    <>
      
        
          <h1>Get started</h1>

          <Batsman></Batsman>
          


          <Counter></Counter>
          
       
      <button onClick={handlerClick}>Click ME</button> <br />
      {/* not usable */}
      <button onClick={ function handlerClick2(){
        alert('i m clicked 2')
      }}>Click ME 2</button>
      {/* with arro fun */}

      <button onClick={handlerClick3}>Click ME 3</button> 
      {/* arro fun in onclick */}
       <button onClick={()=> alert('Yes 4th time clicked')}>Click ME 4</button> 

       {/* another way  */}
       
       <button onClick={()=>handlerAdd5(6)}>Click to add 5</button>
      
      

      
      
    </>
  )
}

export default App
