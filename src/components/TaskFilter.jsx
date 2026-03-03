export default function TaskFilter({ filter, setFilter }) {
    return (
        <div className="flex gap-4 justify-center mt-10">
            <button
                onClick={() => setFilter("All")}
                className={`px-6 py-2.5 rounded-full font-medium transition-all bg-blue-500 ${filter === "All" ? "bg-blue-800 text-white shadow-md" : "bg-white/40 text-gray-700 hover:bg-white/70"}`}
            >
                All
            </button>
            <button
                onClick={() => setFilter("Pending")}
                className={`px-6 py-2.5 rounded-full font-medium transition-all bg-red-500 ${filter === "Pending" ? "bg-gray-800 text-white shadow-md" : "bg-white/40 text-gray-700 hover:bg-white/70"}`}
            >
                Pending
            </button>
            <button
                onClick={() => setFilter("Completed")}
                className={`px-6 py-2.5 rounded-full font-medium transition-all bg-green-500 ${filter === "Completed" ? "bg-gray-800 text-white shadow-md" : "bg-white/40 text-gray-700 hover:bg-white/70"}`}
            >
                Completed
            </button>
        </div>
    );
}
