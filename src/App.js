
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask,deleteTask,toggleTask,setFilter } from "./redux/actions";

function App() {
  const tasks = useSelector(state => state.tasks);
    const filter = useSelector(state => state.filter);
    const [text, setText] = useState("");
    const dispatch = useDispatch();


  const handleTaskAdd = () => {
    if (!text) {
      return;
    }
    dispatch(addTask(text));
    setText("");
  }

    const handleDeleteTask = (id) => {
        return () => {
            dispatch(deleteTask(id));
        }
    }

   const filterTasks = () => {
        return tasks.tasks.filter(task => {
            switch (filter) {
                case "completed":
                    return task.completed;
                case "not-completed":
                    return !task.completed;

                default:
                    return true;
            }
        })
    }
      return (
    <div>
      <input type="text" value={text} onChange={(e) => setText(e.target.value)}/>
      <button onClick={handleTaskAdd}>Add</button>
      <br />
      <button onClick={() => dispatch(setFilter("all"))}>All</button>
      <button onClick={() => dispatch(setFilter("completed"))}>Completed</button>
      <button onClick={() => dispatch(setFilter("not-completed"))}>Not completed</button>
      {filterTasks().map(task => <li key={task.id}>
        <p>{task.text}</p>
        <input type="checkbox" value={task.completed} onClick={() => dispatch(toggleTask(task.id))}/>
        <button onClick={handleDeleteTask(task.id)}>Delete</button>
      </li>)}
    </div>
  );
}

export default App;


