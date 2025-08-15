import React, { useState } from 'react'

function ToDoList(){
    const [tasks, setTasks] = useState(["practice leetcode problems","research new technologies", "lift weights"]);
    const [newTask, setNewTask] = useState("");

    function handleInputChange(event){
        setNewTask(event.target.value);

    }
    function addTask(){
        if (newTask.trim() ==="") return;
        setTasks(t => [...t, newTask.trim()]);
        setNewTask("");
        }
    
    function deleteTask(index){
        setTasks(prev => prev.filter((_, i) => i !== index));


    }
    function moveTaskUp(index){
        if (index === 0) return; // top item can't go up
        setTasks(prev => {
          const next = [...prev];                           // clone, don't mutate state
          [next[index - 1], next[index]] = [next[index], next[index - 1]]; // swap
          return next;
        });
      }
      
      function moveTaskDown(index){
        setTasks(prev => {
          if (index >= prev.length - 1) return prev;       // bottom item can't go down
          const next = [...prev];
          [next[index], next[index + 1]] = [next[index + 1], next[index]];
          return next;
        });
      

    }

     return (<div className="to-do-list">
        <h1>To-Do-List</h1>

        <div>
            <input
                type='text'
                placeholder="Enter a task"
                value={newTask}
                onChange={handleInputChange}/>
            <button
                className="add-button"
                type= "button"
                onClick={addTask}
            >
                Add
            </button>
        
        </div>
        <ol>
            {tasks.map((task, index) =>
                <li key={index}>
                    <span className="text">{task}</span>
                    <button
                    className= "delete-button"
                    type="button"
                        onClick={() => deleteTask(index)}>
                        Delete
                    </button>
                    <button
                    className= "move-button"
                    type="button"
                        onClick={() => moveTaskUp(index)}>
                       👆🏿
                    </button>
                    <button
                    className= "move-button"
                    type="button"
                        onClick={() => moveTaskDown(index)}>
                       👇🏿
                    </button>
                </li>
            )}
        </ol>

     </div>);
}
export default ToDoList