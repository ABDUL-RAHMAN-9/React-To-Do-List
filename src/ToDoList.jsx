import React, { useState, useEffect } from "react";
import {
    Plus,
    Trash2,
    ChevronUp,
    ChevronDown,
    CheckCircle2,
    Circle,
    LayoutGrid,
    List,
    Search,
    Calendar,
} from "lucide-react";

const ToDoList = () => {
    // Character limit configuration
    const MAX_CHAR_LIMIT = 100;

    // State for Tasks
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem("tasks-2026");
        return saved ? JSON.parse(saved) : [];
    });

    // State for Profile Name
    const [userName, setUserName] = useState(() => {
        return localStorage.getItem("user-name-2026") || "Guest User";
    });

    const [newTask, setNewTask] = useState("");
    const [isGridView, setIsGridView] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        localStorage.setItem("tasks-2026", JSON.stringify(tasks));
        localStorage.setItem("user-name-2026", userName);
    }, [tasks, userName]);

    const addTask = () => {
        if (newTask.trim() !== "") {
            const taskObj = {
                id: Date.now(),
                text: newTask.trim().slice(0, MAX_CHAR_LIMIT),
                completed: false,
                createdAt: new Date().toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                }),
            };
            setTasks([taskObj, ...tasks]);
            setNewTask("");
        }
    };

    const deleteTask = (id) => setTasks(tasks.filter((task) => task.id !== id));

    const toggleComplete = (id) => {
        setTasks(
            tasks.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task,
            ),
        );
    };

    const moveTask = (index, direction) => {
        const updatedTasks = [...tasks];
        const nextIndex = direction === "up" ? index - 1 : index + 1;
        if (nextIndex >= 0 && nextIndex < tasks.length) {
            [updatedTasks[index], updatedTasks[nextIndex]] = [
                updatedTasks[nextIndex],
                updatedTasks[index],
            ];
            setTasks(updatedTasks);
        }
    };

    const filteredTasks = tasks.filter((t) =>
        t.text.toLowerCase().includes(searchQuery.toLowerCase()),
    );

    const completedCount = tasks.filter((t) => t.completed).length;

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col justify-between font-sans selection:bg-zinc-200 dark:selection:bg-zinc-800 transition-colors duration-200">
            <div className="max-w-5xl w-full mx-auto px-6 py-12 flex-1">
                {/* TOP BAR / NAVIGATION */}
                <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-900 pb-6 mb-12">
                    <div className="flex flex-col gap-1">
                        <span className="text-[10px] text-zinc-400 dark:text-zinc-500 uppercase tracking-widest font-semibold">
                            Workspace
                        </span>
                        <input
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
                            className="bg-transparent border-none p-0 text-sm font-medium text-zinc-700 dark:text-zinc-300 w-40 focus:ring-0 focus:outline-none hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
                            title="Click to edit workspace name"
                        />
                    </div>

                    <div className="flex items-center gap-6 text-xs text-zinc-400 dark:text-zinc-500">
                        <div>
                            <span>Total:</span>{" "}
                            <span className="font-semibold text-zinc-700 dark:text-zinc-300 ml-1">
                                {tasks.length}
                            </span>
                        </div>
                        <div className="h-4 w-[1px] bg-zinc-200 dark:bg-zinc-800"></div>
                        <div>
                            <span>Completed:</span>{" "}
                            <span className="font-semibold text-emerald-600 dark:text-emerald-500 ml-1">
                                {completedCount}
                            </span>
                        </div>
                    </div>
                </div>

                {/* HEADER SECTION */}
                <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
                    <div>
                        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                            Focus
                        </h1>
                        <p className="text-zinc-500 text-sm mt-1">
                            Keep track of your day-to-day work simply.
                        </p>
                    </div>

                    {/* View Toggle Switch */}
                    <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-900/50 p-1 rounded-lg border border-zinc-200 dark:border-zinc-800/80 self-start sm:self-auto">
                        <button
                            onClick={() => setIsGridView(false)}
                            className={`p-1.5 rounded-md transition-all ${!isGridView ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm dark:shadow-none" : "text-zinc-400 dark:text-zinc-500 hover:text-zinc-600 dark:hover:text-zinc-300"}`}
                            title="List View">
                            <List size={16} />
                        </button>
                        <button
                            onClick={() => setIsGridView(true)}
                            className={`p-1.5 rounded-md transition-all ${isGridView ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm dark:shadow-none" : "text-zinc-400 dark:text-zinc-500 hover:text-zinc-600 dark:hover:text-zinc-300"}`}
                            title="Grid View">
                            <LayoutGrid size={16} />
                        </button>
                    </div>
                </header>

                {/* INPUT & FILTER AREA */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
                    <div className="md:col-span-2 relative">
                        <input
                            type="text"
                            placeholder="Add a new task..."
                            value={newTask}
                            maxLength={MAX_CHAR_LIMIT}
                            onChange={(e) => setNewTask(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && addTask()}
                            className="w-full bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800/80 rounded-xl py-3 px-4 pl-11 pr-28 outline-none focus:border-zinc-400 dark:focus:border-zinc-700 transition-all text-sm text-zinc-800 dark:text-zinc-200 placeholder-zinc-400 dark:placeholder-zinc-600"
                        />
                        <Plus
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-600"
                            size={16}
                        />

                        {/* Action Group: Character Counter & Add Button */}
                        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
                            {newTask.length > 0 && (
                                <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-mono tracking-tight tabular-nums">
                                    {newTask.length}/{MAX_CHAR_LIMIT}
                                </span>
                            )}
                            <button
                                onClick={addTask}
                                className="bg-zinc-900 dark:bg-zinc-200 text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-white px-3 py-1.5 rounded-lg text-xs font-medium transition-all">
                                Add
                            </button>
                        </div>
                    </div>

                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search tasks..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800/80 rounded-xl py-3 px-4 pl-10 outline-none focus:border-zinc-400 dark:focus:border-zinc-700 transition-all text-sm text-zinc-800 dark:text-zinc-200 placeholder-zinc-400 dark:placeholder-zinc-600"
                        />
                        <Search
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-600"
                            size={14}
                        />
                    </div>
                </div>

                {/* TASK CONTAINER */}
                {filteredTasks.length === 0 ? (
                    <div className="text-center py-16 border border-dashed border-zinc-200 dark:border-zinc-900 rounded-2xl">
                        <p className="text-zinc-400 dark:text-zinc-600 text-sm">
                            No tasks found.
                        </p>
                    </div>
                ) : (
                    <div
                        className={
                            isGridView
                                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                                : "flex flex-col gap-3"
                        }>
                        {filteredTasks.map((task, index) => (
                            <div
                                key={task.id}
                                className={`group flex flex-col justify-between bg-white dark:bg-zinc-900/10 border border-zinc-200 dark:border-zinc-900 p-5 rounded-2xl hover:border-zinc-300 dark:hover:border-zinc-850 hover:bg-zinc-50/50 dark:hover:bg-zinc-900/25 transition-all duration-300 ${task.completed ? "opacity-60" : ""}`}>
                                <div>
                                    <div className="flex items-start justify-between gap-3">
                                        <button
                                            onClick={() =>
                                                toggleComplete(task.id)
                                            }
                                            className="mt-0.5 transition-transform active:scale-110 shrink-0">
                                            {task.completed ? (
                                                <CheckCircle2
                                                    className="text-zinc-400 dark:text-zinc-400"
                                                    size={18}
                                                />
                                            ) : (
                                                <Circle
                                                    className="text-zinc-300 dark:text-zinc-700 hover:text-zinc-500 dark:hover:text-zinc-500"
                                                    size={18}
                                                />
                                            )}
                                        </button>

                                        {/* Applied break-words & overflow-hidden handling to prevent card stretching */}
                                        <div className="flex-1 min-w-0 overflow-hidden">
                                            <p
                                                className={`text-sm leading-relaxed break-words whitespace-pre-wrap ${task.completed ? "line-through text-zinc-400 dark:text-zinc-600" : "text-zinc-800 dark:text-zinc-300"}`}>
                                                {task.text}
                                            </p>
                                        </div>

                                        <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                                            <button
                                                onClick={() =>
                                                    moveTask(index, "up")
                                                }
                                                className="p-1 hover:text-zinc-600 dark:hover:text-zinc-300 text-zinc-300 dark:text-zinc-700 transition-colors"
                                                title="Move Up">
                                                <ChevronUp size={14} />
                                            </button>
                                            <button
                                                onClick={() =>
                                                    moveTask(index, "down")
                                                }
                                                className="p-1 hover:text-zinc-600 dark:hover:text-zinc-300 text-zinc-300 dark:text-zinc-700 transition-colors"
                                                title="Move Down">
                                                <ChevronDown size={14} />
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-6 flex items-center justify-between border-t border-zinc-100 dark:border-zinc-900/60 pt-3">
                                    <div className="flex items-center gap-1.5 text-[10px] text-zinc-400 dark:text-zinc-600">
                                        <Calendar size={10} />
                                        <span>{task.createdAt}</span>
                                    </div>

                                    <button
                                        onClick={() => deleteTask(task.id)}
                                        className="flex items-center gap-1 text-[10px] font-medium text-zinc-400 dark:text-zinc-600 hover:text-red-500 dark:hover:text-zinc-400 transition-colors">
                                        <Trash2 size={12} />
                                        <span>Delete</span>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* FOOTER SECTION */}
            <footer className="w-full max-w-5xl mx-auto px-6 py-8 border-t border-zinc-200 dark:border-zinc-900/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400 dark:text-zinc-600">
                <p>© 2026 Focus Workspace.</p>
                <p>
                    Built by{" "}
                    <a
                        href="https://github.com/abdul-rahman-0x"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors underline underline-offset-4">
                        Abdul Rahman
                    </a>
                </p>
            </footer>
        </div>
    );
};

export default ToDoList;
