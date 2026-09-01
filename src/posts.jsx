import {use} from "react"
import Post from './post'
export default function Posts({postsPromise}){
    const pp = use(postsPromise)
    console.log(pp)
   return(
    <div>
        <h1>All posts are here:{pp.length}</h1>
         {
        pp.map(post=><Post post={post}></Post>)    
    }
    </div>
    )
}