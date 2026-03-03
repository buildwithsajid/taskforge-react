import { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskFilter from "./components/TaskFilter";
import TaskItem from "./components/TaskItem";

function App() {
  // this is for saving tasks in local storage. we get them here when the app loads
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      return JSON.parse(saved);
    }
    return [];
  });

  // simple variables for our form inputs
  const [newTask, setNewTask] = useState("");
  const [dueDate, setDueDate] = useState("");

  // filtering state: All, Pending, Completed
  const [filter, setFilter] = useState("All");

  // for editing
  const [isEditing, setIsEditing] = useState(null); // stores the id of task being edited
  const [editText, setEditText] = useState("");

  // this runs when component loads and whenever tasks change to save in local storage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // add a new task
  const handleAdd = (e) => {
    e.preventDefault();
    if (newTask.trim() === "") return;

    const taskObj = {
      id: Date.now(), // simple way to get unique id
      text: newTask,
      completed: false,
      dueDate: dueDate,
    };

    setTasks([...tasks, taskObj]);
    setNewTask("");
    setDueDate(""); // clear input
  };

  // delete a task
  const handleDelete = (id) => {
    // we keep all tasks that DO NOT match the id we want to delete
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
  };

  // toggle completed status
  const handleToggle = (id) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        // change completed from true to false or false to true
        return { ...task, completed: !task.completed };
      }
      return task;
    });
    setTasks(updatedTasks);
  };

  // start editing
  const startEditing = (task) => {
    setIsEditing(task.id);
    setEditText(task.text);
  };

  // here we update the task text after editing
  const handleEdit = (id) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        return { ...task, text: editText };
      }
      return task;
    });
    setTasks(updatedTasks);
    setIsEditing(null); // stop editing
    setEditText("");
  };

  // how filtering works: we just filter the array before showing it
  const filteredTasks = tasks.filter((task) => {
    if (filter === "Completed") return task.completed;
    if (filter === "Pending") return !task.completed;
    return true; // if 'All', return everything
  });

  return (
    // We add a nice colorful gradient background to make the "mirror" glass effect visible
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-white-300 to-blue-200 p-6 sm:p-12 font-sans relative overflow-hidden">
      {/* Decorative background blur blobs for extra depth */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">

        {/* Main Header and Form Area - Glassmorphic */}
        <div className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-[2.5rem] p-8 sm:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
          <h1 className="text-4xl sm:text-6xl font-extrabold mb-10 text-center text-gray-800 tracking-tight underline">
            TaskForge
          </h1>

          <TaskForm
            handleAdd={handleAdd}
            newTask={newTask}
            setNewTask={setNewTask}
            dueDate={dueDate}
            setDueDate={setDueDate}
          />

          <TaskFilter
            filter={filter}
            setFilter={setFilter}
          />
        </div>

        {/* Grid of Task Boxes */}
        {filteredTasks.length === 0 ? (
          <div className="bg-white/30 backdrop-blur-xl rounded-[2.5rem] p-16 text-center text-gray-600 border border-white/50 shadow-sm max-w-4xl mx-auto">
            <p className="text-2xl font-medium">No tasks found here</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                handleToggle={handleToggle}
                handleDelete={handleDelete}
                startEditing={startEditing}
                isEditing={isEditing}
                editText={editText}
                setEditText={setEditText}
                handleEdit={handleEdit}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
