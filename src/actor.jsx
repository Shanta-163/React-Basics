import './App.css'
export default function Actor({actor}){
    console.log(actor)
    return(
        <div className='actor'>
        <h3>Actor's Name :{actor.name} </h3>
        <p>Actor's Age :{actor.age} </p>
        </div>
    )
}