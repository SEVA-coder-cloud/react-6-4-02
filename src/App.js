
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask } from "./redux/action";

function App() {
  const tasks = useSelector(state => state.tasks);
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

    return (
        <div>
            <input type="text" value={text} onChange={(e) => setText(e.target.value)}/>
            <button onClick={handleTaskAdd}>Add</button>
            {tasks.map(task => <li>
                <p>{task.text}</p>
                <input type="checkbox" value={task.completed}/>
                <button onClick={handleDeleteTask(task.id)}>Delete</button>
            </li>)}
        </div>
    );
}

export default App;


