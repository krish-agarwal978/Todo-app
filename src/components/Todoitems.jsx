import styles from "./Todoitems.module.css";
import Todoitem from "./Todoitem";
const Todoitems = ({ Todoitems, deleteTodoitem, toggleTodoitem }) => {
  return (
    <div className={styles.itemscontainer}>
      {Todoitems.map((item) => {
        return (
          <Todoitem
            key={item.id }
            todoName={item.Name}
            todoDate={item.duedate}
            id={item.id}
            completed={item.completed}
            deleteTodoitem={deleteTodoitem}
            toggleTodoitem={toggleTodoitem}
          ></Todoitem>
        );
      })}
    </div>
  );
};

export default Todoitems;
