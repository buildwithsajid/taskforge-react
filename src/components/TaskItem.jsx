export default function TaskItem({
    task,
    handleToggle,
    handleDelete,
    startEditing,
    isEditing,
    editText,
    setEditText,
    handleEdit
}) {
    return (
        <div
            className={`group relative flex flex-col justify-between p-7 rounded-[2.5rem] border shadow-lg backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${task.completed
                    ? "bg-white/20 border-white/30"
                    : "bg-white/60 border-white/60"
                }`}
        >
            <div>
                <div className="flex justify-between items-start mb-5">
                    <span className="flex items-center gap-3">
                        {/* Custom looking checkbox */}
                        <div
                            onClick={() => handleToggle(task.id)}
                            className={`w-7 h-7 flex-shrink-0 cursor-pointer rounded-full border-2 transition-all flex items-center justify-center ${task.completed ? "bg-green-500 border-green-500 shadow-sm" : "border-gray-400 hover:border-gray-600 bg-white/50"
                                }`}
                        >
                            {task.completed && (
                                <svg className="w-4 h-4 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                </svg>
                            )}
                        </div>
                    </span>

                    {/* Delete Button */}
                    <button
                        onClick={() => handleDelete(task.id)}
                        className="text-gray-900 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-white/60 sm:opacity-0 sm:group-hover:opacity-100"
                        title="Delete"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                    </button>
                </div>

                {isEditing === task.id ? (
                    <div className="flex flex-col gap-4">
                        <textarea
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            className="bg-gray/50 backdrop-blur-md border border-white/50 p-4 rounded-2xl w-full focus:outline-none focus:ring-2 focus:ring-purple-300 min-h-[100px] text-gray-800 text-lg shadow-sm"
                        />
                        <button
                            onClick={() => handleEdit(task.id)}
                            className="bg-gray/30 text-white px-4 py-2.5 rounded-xl font-medium hover:bg-blue-900/40 transition active:scale-95 shadow-sm"
                        >
                            Save
                        </button>
                    </div>
                ) : (
                    <div className="min-h-[80px]">
                        <h3 className={`text-xl font-medium leading-relaxed break-words ${task.completed ? "line-through text-gray-900 opacity-80" : "text-gray-800"
                            }`}>
                            {task.text}
                        </h3>
                    </div>
                )}
            </div>

            {/* Footer of the card */}
            <div className="mt-6 flex justify-between items-center pt-5 border-t border-gray-400/20">
                <span className={`text-sm font-medium flex items-center gap-1.5 ${task.completed ? "text-gray-900" : "text-gray-900"}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {task.dueDate ? task.dueDate : "No date"}
                </span>

                {isEditing !== task.id && (
                    <button
                        onClick={() => startEditing(task)}
                        className="text-sm font-semibold text-gray-700 hover:text-gray-900 bg-white/40 px-4 py-2 rounded-full transition-all hover:bg-white/80 shadow-[0_2px_10px_rgb(0,0,0,0.02)] border border-white/50"
                    >
                        Edit
                    </button>
                )}
            </div>
        </div>
    );
}
