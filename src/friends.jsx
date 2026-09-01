import {use} from "react"
export default function Friends({friendsPromise}){
    const bondu = use(friendsPromise);
    console.log(bondu)
    return(
        <div>
        <h1>Friends:{bondu.length}</h1>
        </div>
    )
}