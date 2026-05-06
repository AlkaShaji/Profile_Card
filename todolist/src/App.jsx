import { useState } from "react";

export default function App() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);

  // Add Todo
  function handleAdd() {
    if (input.trim() === "") return;

    setTodos([...todos, { text: input, completed: false, editing: false }]);
    setInput("");
  }

  // Delete Todo
  function handleDelete(index) {
    setTodos(todos.filter((_, i) => i !== index));
  }

  // Toggle Complete
  function handleComplete(index) {
    const updated = [...todos];
    updated[index].completed = !updated[index].completed;
    setTodos(updated);
  }

  // Enable Edit
  function handleEdit(index) {
    const updated = [...todos];
    updated[index].editing = true;
    setTodos(updated);
  }

  // Save Edit
  function handleSave(index, newText) {
    const updated = [...todos];
    updated[index].text = newText;
    updated[index].editing = false;
    setTodos(updated);
  }

  return (
    <div className="h-screen w-screen bg-gradient-to-br from-indigo-200 to-purple-400 flex flex-col items-center">
      <h1 className="mt-20 text-4xl font-bold mb-8">To Do List</h1>

      {/* Input */}
      <div className="flex mb-6">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter task..."
          className="px-3 py-2 rounded-l-lg border outline-none"
        />
        <button
          onClick={handleAdd}
          className="bg-blue-500 text-white px-4 rounded-r-lg hover:bg-blue-600"
        >
          +
        </button>
      </div>

      {/* Todo List */}
      <div className="w-1/2 space-y-3">
        {todos.map((todo, index) => (
          <div
            key={index}
            className="flex justify-between items-center
            bg-white/30 backdrop-blur-md border border-white/20 
            rounded-xl px-4 py-3 shadow-lg"
            >
            
            {todo.editing ? (
              <input
                defaultValue={todo.text}
                onBlur={(e) => handleSave(index, e.target.value)}
                className="border px-2 py-1 rounded"
                autoFocus
              />
            ) : (
              <p
                className={`${
                  todo.completed ? "line-through text-gray-400" : ""
                }`}
              >
                {todo.text}
              </p>
            )}

            {/* Buttons */}
            <div className="flex gap-2">
              {/* Complete */}
              <button
                onClick={() => handleComplete(index)}
                className="bg-green-100 p-2 rounded hover:bg-green-300"
              >
                {todo.completed ? "✔️" : "⏳"}
              </button>

              {/* Edit */}
              <button
                onClick={() => handleEdit(index)}
                className="bg-yellow-100 p-2 rounded hover:bg-yellow-300"
              >
                ✏️
              </button>

              {/* Delete */}
              <button
                onClick={() => handleDelete(index)}
                className="bg-red-100 p-2 rounded hover:bg-red-300"
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}