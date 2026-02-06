import React, { useState } from "react";
import "./ToDoList.css"
function ToDo() {
  const [tasks, setTasks] = useState([
    "Eet fruits",
    "Go to market",
    "Watch a movie",
  ]);
  const [task, setTask] = useState("");
  function handleInput(event) {
    setTask((t) => event.target.value);
  }
  function addTask() {
    if(!task.trim()) return;
    setTasks([...tasks, task]);
    document.querySelector(".input-task").value="";
    setTask(t=>"")
    console.log(tasks);
  }
  function deleteTask(index) {
    const temp = tasks.filter((item,idx)=>idx!=index);
    setTasks(t=>temp)
  }
  function moveTaskUp() {}
  function moveTaskDown() {}
  return (
    <>
      <h1>To-Do-List</h1>
      <div className="input-container">
        <input
          onChange={handleInput}
          type="text"
          className="input-task"
          placeholder="Enter a task"
        ></input>
        <button type="button" onClick={addTask}>
          Add
        </button>
      </div>

      <ol>
        {tasks.map((task, index) => (
          <li key={index}>
            <span className="task">{`${index+1}.${"     "}${task}`}</span>
            <button onClick={() => deleteTask(index)}>Delete</button>
          </li>
        ))}
      </ol>
    </>
  );
}

export default ToDo;
