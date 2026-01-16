
import styles from './completed_todos.module.css';
import { FaTrash } from 'react-icons/fa';

export default function CompletedTodos({ todos, toggleTodoitem, deleteTodoitem }) // these are the pros passed from App.jsx
{
    const completedTodos = todos.filter(todo => todo.completed); // filtering the todos to get only completed ones 

    return (
        <div className={styles.completedTodos}>
            <h2>Completed Todos</h2>
            {completedTodos.length === 0 ? (
                <p>No completed todos yet</p>
            ) : (
                <ul>
                    {completedTodos.map(todo => (
                        <li key={todo.id} className={styles.completedTodoItem}>
                            <span className={styles.todoText}>
                                {todo.Name} - {todo.duedate}
                            </span>  
                            <button onClick={() => toggleTodoitem(todo.id)}>Mark Incomplete</button> 
                            <button onClick={() => deleteTodoitem(todo.id)}> <FaTrash size={20} /></button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
    
}

// Calls toggleTodoitem ,Flips completed from true → false, Todo moves back to active list