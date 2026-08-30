/*export default function ToDo ({task,isDone,time=0}){
   return(
    isDone? <li>Done:{task} time:{time}</li> 
    : <li>Not Done : {task}</li>
   )
}*/
// ternary : condition?true:false
/*export default function ToDo ({task,isDone,time=0}){
   return(
    isDone && <li>Done :{task} time:{time}</li>
   )
}*/
export default function ToDo ({task,isDone,time=0}){
    let listItem ;
   if(isDone==="true"){
    listItem = <li>Done:{task}</li>
   }
   else{
    listItem = <li>Not done : {task}</li>
   }
   return listItem;
}
