import { FaTrash } from "react-icons/fa";
import "./Todoitem.css";

function Todoitem ({ todoName, todoDate, id,deleteTodoitem, toggleTodoitem, completed}) // these are the props passed from Todoitems.jsx
{
  return (
    <div className="container">
      <div className="row kg-row">
        <div className="col-sm-1">
          <input type="checkbox" checked={completed} onChange={() => toggleTodoitem(id)} />
        </div>
        <div className="col-sm-5 todo-name" style={{ textDecoration: completed ? 'line-through' : 'none' }}>{todoName}</div>
        <div className="col-sm-4 todo-date" >{todoDate}</div>
        <div className="col-sm-2 todo-actions">
          <button type="button" className="btn btn-danger kg-button" onClick={() => {
              deleteTodoitem(id);
          }}>
           <FaTrash size={17} />
           <span className="delete-text">Delete</span>
          </button>
        </div>
      </div>
    </div>
  );
   
}

export default Todoitem;