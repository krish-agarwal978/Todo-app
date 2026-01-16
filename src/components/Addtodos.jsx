import { useState, useRef } from "react";
import { BiMessageAdd } from "react-icons/bi";
import "./Addtodos.css";

function Addtodos({ addTodoitem }) {
  const todoname = useRef(null); // null is initial value
  const tododate = useRef(null);
  const [toast, setToast] = useState({
  show: false,
  type: "",   // "success" | "error"
  message: ""
});


  const handleAddTodo = () => {
    const name = todoname.current.value.trim();
    const date = tododate.current.value;

      if (!name || !date) {
    setToast({
      show: true,
      type: "error",
      message: "Please fill all fields"
    });

    setTimeout(() => {
      setToast({ show: false, type: "", message: "" });
    }, 2500
  );

    return;
  }

    addTodoitem(name, date);

    // reset inputs
    todoname.current.value = "";
    tododate.current.value = "";
    todoname.current.focus();// focus back to todoname input

     // ✅ Success toast
  setToast({
    show: true,
    type: "success",
    message: "Task is Added!"
  });

  setTimeout(() => {
    setToast({ show: false, type: "", message: "" });
  }, 2500);
  };

  return (
    <>
      <div className="container text-center">
        <div className="row kg-row">
          <div className="col-sm-6">
            <input
              type="text"
              ref={todoname} // ref={todoname} passes a reference to that specific input DOM element, not its value.so that we can access its value later using todoname.current.value,also to manipulate it (like focusing it).
              placeholder="Enter Todo Here"
              onKeyDown={(e) => {
                if (e.key === "Enter" && todoname.current.value.trim()) {
                  tododate.current.focus();
                }
              }}
            />
          </div>

          <div className="col-sm-4">
            <input
              type="date"
              ref={tododate}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleAddTodo();
                }
              }}
            />
          </div>

          <div className="col-sm-2">
            <button
              type="button"
              className="btn btn-success kg-button"
              onClick={handleAddTodo}
            >
              <BiMessageAdd />
            </button>
          </div>
        </div>
      </div>

   {toast.show && (
  <div className={`custom-toast ${toast.type}`}>
    <div className="toast-content">
      <span className="toast-icon">
        {toast.type === "success" ? "✔" : "⚠"}
      </span>

      <span className="toast-text">{toast.message}</span>

      <button
        className="toast-close"
        onClick={() => setToast({ show: false, type: "", message: "" })}
      >
        ×
      </button>
    </div>

    <div className="toast-progress"></div>
  </div>
)}


    </>
  );
}

export default Addtodos;
