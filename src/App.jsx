import { useState, useEffect } from "react";
import TaskList from "./components/TaskList";
import SearchBar from "./components/SearchBar";
import FilterButtons from "./components/FilterButtons";
import "./App.css";

function App() {

const [text,setText] = useState("")
const [texts,setTexts] = useState([])
const [editIndex,seteditIndex] = useState(-1)
const [filter,setFilter] = useState("All")
const [searchTerm,setsearchTerm] = useState("")
const [duedate,setduedate] = useState("")

useEffect(()=>{
 const savedTasks = JSON.parse(localStorage.getItem("tasks")) || []
 setTexts(savedTasks)
},[])

useEffect(()=>{
 localStorage.setItem("tasks",JSON.stringify(texts))
},[texts])


const AddFun = ()=>{
 if(text.trim() === "") return

 if(editIndex !== -1){
  const updated = [...texts]
  updated[editIndex].task = text
  updated[editIndex].enddate = duedate
  setTexts(updated)
  seteditIndex(-1)
 } 
 else{
  const newtask = {
   id:Date.now(),
   task:text,
   status:"Pending",
   enddate:duedate
  }

  setTexts([...texts,newtask])
 }

 setText("")
 setduedate("")
}

const editFun = (index)=>{
 setText(texts[index].task)
 setduedate(texts[index].enddate)
 seteditIndex(index)
}

const deleteFun = (index)=>{
 setTexts(texts.filter((_,i)=> i !== index))
}

const togglestatus = (index)=>{
 const update=[...texts]
 update[index].status = update[index].status === "Pending" ? "Completed" : "Pending"
 setTexts(update)
}

const filteredstatus = texts
.filter(task=>{
 if(filter === "All") return true
 return task.status === filter
})
.filter(task=>task.task.toLowerCase().includes(searchTerm.toLowerCase()))

return(

<div className="container">

<h1 className="title">Task Manager</h1>

<div className="input-group">

<input
type="text"
value={text}
placeholder="Enter Task"
onChange={(e)=>setText(e.target.value)}
/>

<input
type="date"
value={duedate}
onChange={(e)=>setduedate(e.target.value)}
/>

<button onClick={AddFun}>
{editIndex === -1 ? "Add Task" : "Update Task"}
</button>

</div>

<SearchBar
searchTerm={searchTerm}
setsearchTerm={setsearchTerm}
/>

<FilterButtons
setFilter={setFilter}
/>

<TaskList
filteredstatus={filteredstatus}
editFun={editFun}
deleteFun={deleteFun}
togglestatus={togglestatus}
/>

</div>

)

}

export default App