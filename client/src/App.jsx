import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Organise a web development Tutorial",
      description: "Teaching and mentoring teenagers and young adults that are interested in learning web development.",
      status: "In Progress",
    },
    {
      id: 2,
      title: "Build more relevant Projects",
      description: "Work on relevant projects that will be of impact to the society.",
      status: "To Do",
    },
    {
      id: 3,
      title: "Practise and learn more skills",
      description: "Work on JavaScript and react projects, Learn SQL.",
      status: "Completed",
    },
  ]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [filter, setFilter] = useState("All");

  
  const addTask = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Please enter a task title.");
      return;
    }

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      status: "To Do",
    };

    setTasks([...tasks, newTask]);
    setTitle("");
    setDescription("");
  };

  
  const updateTask = (id, newStatus) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, status: newStatus }
          : task
      )
    );
  };


  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const filteredTasks =
    filter === "All"
      ? tasks
      : tasks.filter((task) => task.status === filter);

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">TaskFlow<span>.</span></h2>

        <p className="menu-label">MENU</p>

        <div className="menu-item active">
          <span>▦</span> My Tasks
        </div>

        <div className="menu-item">
          <span>◷</span> Overview
        </div>

        <div className="sidebar-bottom">
          <p>Personal Workspace</p>
          <h3>My Dashboard</h3>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>My Tasks</h1>
            <p>Manage your work and stay productive.</p>
          </div>
          <div className="profile">U</div>
        </header>

        <section className="stats">
          <div className="stat-card">
            <p>Total Tasks</p>
            <h2>{tasks.length}</h2>
          </div>

          <div className="stat-card">
            <p>Completed</p>
            <h2>{completedTasks}</h2>
          </div>

          <div className="stat-card">
            <p>Remaining</p>
            <h2>{tasks.length - completedTasks}</h2>
          </div>
        </section>

        <section className="task-section">
          <div className="section-heading">
            <h2>Your Tasks</h2>
          </div>

          <form className="task-form" onSubmit={addTask}>
            <h3>Create a New Task</h3>

            <input
              type="text"
              placeholder="Enter task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              placeholder="Enter task description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <button type="submit">+ Add Task</button>
          </form>

          <div className="filter-buttons">
            {["All", "To Do", "In Progress", "Completed"].map(
              (status) => (
                <button
                  key={status}
                  className={filter === status ? "selected" : ""}
                  onClick={() => setFilter(status)}
                >
                  {status}
                </button>
              )
            )}
          </div>

          <div className="task-list">
            {filteredTasks.length === 0 ? (
              <p className="empty-state">No tasks found. Add a new task!</p>
            ) : (
              filteredTasks.map((task) => (
                <div className="task-card" key={task.id}>
                  <div className="task-info">
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>
                  </div>

                  <div className="task-actions">
                    <select
                      value={task.status}
                      onChange={(e) =>
                        updateTask(task.id, e.target.value)
                      }
                    >
                      <option>To Do</option>
                      <option>In Progress</option>
                      <option>Completed</option>
                    </select>

                    <button
                      className="delete-btn"
                      onClick={() => deleteTask(task.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
