import './App.css'
import Posts from './posts'
import Friends from './friends'
import Users from './users'
import { Suspense } from 'react'
const fetchUsers = fetch("https://jsonplaceholder.typicode.com/posts").then(res=>res.json())
const fetchFriends = async()=>{
  const res = await fetch("https://jsonplaceholder.typicode.com/posts")
  return res.json();
}
const postsFetch = async()=>{
  const res = await fetch("https://jsonplaceholder.typicode.com/posts")
  return res.json();
}
function App() {
  const friendsPromise = fetchFriends();
  const postsPromise = postsFetch();
  return (
    <>
    <h1>React core concepts</h1>
    {/*<Suspense fallback={<p>Loading...</p>}>
    <Users fetchUsers = {fetchUsers}></Users>
    </Suspense>
     <Suspense fallback={<h3>My friends are coming soon...</h3>}>
      <Friends friendsPromise={friendsPromise}></Friends>
     </Suspense>*/}
     <Suspense fallback = {<h1>all posts are here....</h1>}>
      <Posts postsPromise={postsPromise}></Posts>
     </Suspense>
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
//https://jsonplaceholder.typicode.com/posts