export default function TaskForm({ handleAdd, newTask, setNewTask, dueDate, setDueDate }) {
    return (
        <form onSubmit={handleAdd} className="flex flex-col sm:flex-row gap-4 max-w-4xl mx-auto">
            <input
                type="text"
                placeholder="What needs to be done?"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                className="bg-white/50 backdrop-blur-md border border-white/50 p-4 rounded-2xl flex-1 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-500 font-semibold text-gray-800 text-lg shadow-sm transition-all"
            />
            <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="bg-white/50 backdrop-blur-md border border-white/50 p-4 rounded-2xl text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm transition-all text-lg cursor-pointer"
            />
            <button type="submit" className="bg-gray-800 hover:bg-gray-900 text-white font-semibold px-8 py-4 rounded-full transition-all shadow-md active:scale-95 text-lg">
                Add Task
            </button>
        </form>
    );
}
