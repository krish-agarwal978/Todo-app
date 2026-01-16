 import AppName from "./components/AppName";
import Addtodos from "./components/Addtodos";
import Todoitems from "./components/Todoitems";
import "./App.css";
import Welcomemsg from "./components/Welcomemsg";
import Completed_todos from "./components/Completed_todos";
import { useState } from "react";
  function App() {

    const [Todoitemslist,setTodoItemsList]=useState([]);

    const addTodoitem=(name,duedate)=>{
        if (!name.trim() || !duedate) return;
      const newTodoitem={
         id: Date.now(),
        Name:name,
        duedate:duedate,
        completed: false
      };
      setTodoItemsList((currvalue)=>[...currvalue,newTodoitem]); // in the currvalue we get the previous state from the todoitemslist
    };

     const deleteTodoitem=(id)=>{
      const updatedTodoitems=Todoitemslist.filter((item)=>item.id!==id);
      setTodoItemsList(updatedTodoitems);
     }

     const toggleTodoitem=(id)=>{
      const updatedTodoitems=Todoitemslist.map((item)=>
        item.id === id ? {...item, completed: !item.completed} : item
      );
      setTodoItemsList(updatedTodoitems);
     }
  return (
     <center className="todo-container">
      <AppName />
      <Addtodos addTodoitem={addTodoitem} />
      {Todoitemslist.length === 0 ? <Welcomemsg /> : <Todoitems  Todoitems={Todoitemslist} deleteTodoitem={deleteTodoitem} toggleTodoitem={toggleTodoitem}/>}
      <Completed_todos todos={Todoitemslist} toggleTodoitem={toggleTodoitem} deleteTodoitem={deleteTodoitem} />
    </center>
  );
}
export default App;


// What map() does

// Goes through every element
// Transforms each element
// Returns a new array of the same length


// What filter() does

// Goes through every element
// Keeps only those that satisfy a condition
// Returns a new array, usually shorter