import './App.css'
import Counter from './counter'
function App() {
  function handleClick(){
    alert("button is clicked")
  }
   const addNum=(num)=>{
    const add = num + 5;
    alert(add)
  }
  return (
    <>
    <h1>React core concepts</h1>
    <Counter></Counter>
    <button onClick={handleClick}>Click me</button>
    <button onClick={()=>addNum(5)}>click add 5</button>

    </>
  )
}
export default App
{/*state change in react
  function useState(intialValue){
  let state = initialValue;
  funtion setState(newValue){
    let state = newValue;
  }
  return[state,setState]
}*/}