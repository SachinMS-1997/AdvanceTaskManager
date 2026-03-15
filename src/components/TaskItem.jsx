function TaskItem({item,index,editFun,deleteFun,togglestatus}){

 return(
  <li>
   {item.task} <strong>{item.status}</strong>
   due : {item.enddate}

   <button onClick={()=>editFun(index)}>Edit</button>
   <button onClick={()=>deleteFun(index)}>Delete</button>
   <button onClick={()=>togglestatus(index)}>Toggle</button>
  </li>
 )

}

export default TaskItem