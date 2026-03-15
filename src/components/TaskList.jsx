import TaskItem from "./TaskItem"

function TaskList({filteredstatus,editFun,deleteFun,togglestatus}){

return(
<ul>
{filteredstatus.map((item,index)=>(
<TaskItem
 key={item.id}
 item={item}
 index={index}
 editFun={editFun}
 deleteFun={deleteFun}
 togglestatus={togglestatus}
/>
))}
</ul>
)

}

export default TaskList