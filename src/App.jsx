import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([
    "Task 1",
    "Task 2",
    "Task 3",
  ]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([...tasks, task]);
    setTask("");
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((item, i) => i !== index);
    setTasks(newTasks);
  };

  const editTask = (index) => {
    const newTask = prompt("Edit Task", tasks[index]);

    if (newTask !== null && newTask.trim() !== "") {
      const updatedTasks = [...tasks];
      updatedTasks[index] = newTask;
      setTasks(updatedTasks);
    }
  };

  return (
    <div className="container">

      <h1>TODO LIST</h1>

      <hr />

      <input
        type="text"
        placeholder="add item..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button className="add-btn" onClick={addTask}>
        ADD
      </button>

      <div className="task-list">
        {tasks.map((item, index) => (
          <div className="task" key={index}>

            <span>{item}</span>

            <div className="buttons">
              <button onClick={() => deleteTask(index)}>
                Delete
              </button>

              <button onClick={() => editTask(index)}>
                Edit
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default App;