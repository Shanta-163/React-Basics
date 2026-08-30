import Singer from './singer'
import ToDo from './todo'
import './App.css'
import Actor from './actor'
function App() {
const singers = ["jony","jim","sanjana","rahi"]
const actors = [{id: 1 ,name:"Jolil",age:25},
{id: 2 ,name:"Sathi",age:56},
{id:3, name:"Mitu",age:78}]
  return (
    <>
    <h1>React core concepts</h1>
    {/* {
      singers.map(singer=><Singer singer={singer}></Singer>)
     }*/}
     {
      actors.map(actor=><Actor key={actor.id} actor={actor}></Actor>)
     }
    {/*<ToDo task="react" isDone="true" time="1000"></ToDo>
    <ToDo task="js" isDone="false"></ToDo>
    <Person></Person>
    <Student subject="English" name="Kamal"></Student>
    <Student subject="Math"></Student>
    <Developer name="Jorina" ></Developer>
    <Developer name="Abdul" tech="React"></Developer>*/}
    </>
  )
}
function Developer(props){
  console.log(props)
  return(
    <div style = {{
      border:'3px solid green',
      borderRadius : '30px',
      marginBottom: '20px'
    }}>
      <h3>Developer:{props.name} </h3>
      <p>Technology: {props.tech}</p>
    </div>
  )
}
const personStyle ={
  color:'red',
  textAlign:'left',
  fontSize: '30px',
}
function Person(){
  const name = "korim";
  const age = "25";
  return(
    <p style={personStyle}>I am learning react {name} || {age}</p>
  )
}
function Student({subject,name="null"}){
  return(
    <div className='student'>
      <p>Subject :{subject} </p>
      <p>Name :{name} </p>
    </div>
  )
}

export default App
