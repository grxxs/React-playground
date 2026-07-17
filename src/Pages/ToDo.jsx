import { useState, useEffect } from "react";

const PRIORITY_CONFIG = {
  1: {
    label: "Low",
    className: "lowPriority",
  },
  2: {
    label: "Normal",
    className: "normalPriority",
  },
  3: {
    label: "High",
    className: "highPriority",
  },
};

export default function ToDo() {
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskPriority, setNewTaskPriority] = useState("def");
  const [tasks, setTasks] = useState([
    {
      title: "Zakupy",
      priority: 2,
    },
    {
      title: "Sprzątanie",
      priority: 1,
    },
    {
      title: "Praca",
      priority: 3,
    },
  ]);

  useEffect(() => {
    document.title = `Planned tasks: ${tasks.length}`;
  }, [tasks]);

  function handleNewTaskTitleChange(e) {
    setNewTaskTitle(e.target.value);
  }

  function handleNewTaskPriorityChange(e) {
    setNewTaskPriority(e.target.value);
  }

  function handleNewTaskAdd() {
    if (newTaskTitle.trim().length > 0 && newTaskPriority !== "def") {
      const taskToAdd = {
        title: newTaskTitle,
        priority: parseInt(newTaskPriority),
      };

      setTasks((t) => [...t, taskToAdd]);
      setNewTaskTitle("");
      setNewTaskPriority("def");
    }
  }

  function handleDeleteTask(index) {
    setTasks((t) => t.filter((_, i) => i !== index));
  }

  const tasksSorted = tasks.sort(
    (task1, task2) => task1.priority < task2.priority,
  );

  return (
    <div className="mainPage">
      <h2>To-Do-List</h2>
      <div className="toDoWrapper">
        <div className="inputWrapper">
          <input
            type="text"
            placeholder="Enter a text..."
            value={newTaskTitle}
            onChange={handleNewTaskTitleChange}
            className="inputForm"
          />
          <select
            value={newTaskPriority}
            onChange={handleNewTaskPriorityChange}
            className="inputForm"
          >
            <option value="def" disabled>
              Select priority
            </option>
            <option value="1">Low</option>
            <option value="2">Normal</option>
            <option value="3">High</option>
          </select>
        </div>
        <button
          onClick={handleNewTaskAdd}
          className="counterButton newTaskButton"
        >
          Add new task
        </button>
        <ol className="toDoList">
          {tasksSorted.map((task, index) => {
            const taskPriority = PRIORITY_CONFIG[task.priority];
            return (
              <li
                key={index}
                className={`${taskPriority.className} taskElement`}
              >
                <div></div>
                <span className="taskTitle">
                  <span className="taskTitleInner">{task.title}</span>
                </span>
                <button
                  onClick={() => handleDeleteTask(index)}
                  className="counterButton"
                >
                  Delete
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
