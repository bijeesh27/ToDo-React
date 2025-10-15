import React, { useState, useEffect } from "react";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

const Todo: React.FC = () => {
  const [todo, setTodos] = useState<Todo[]>(() => {
    const savedTodos = localStorage.getItem("todoList");
    if (savedTodos) {
      return JSON.parse(savedTodos);
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem("todoList", JSON.stringify(todo));
  }, [todo]);

  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");
  const [error,setError]=useState('')


  const addTodo = () => {
    if(!input){
      setError('Field is empty')
    }
    let exist = todo.some((todo) => todo.text === input.trim());
    if(exist){
      setError('Task is already added')
    }
    if (!exist && input.trim()) {
      const newTodo = {
        id: Date.now(),
        text: input.trim(),        completed: false,
      };
      setTodos((prevTodos) => [...prevTodos, newTodo]);
      setInput("");
      setError('')
    }
  };

  const deleteTodo = (id: number) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };
  const startEdit = (id: number, text: string) => {
    setEditingId(id);
    setEditText(text);
  };

  const saveEdit = () => {
    let exist = todo.some((todo) => todo.text === editText.trim());
    if(exist){
      setError('Task is already added')
    }
    if (!exist && editText.trim() && editingId) {
      setTodos((prevTodos) =>
        prevTodos.map((todo) =>
          todo.id === editingId ? { ...todo, text: editText.trim() } : todo
        )
      );
      setEditingId(null);
      setEditText("");
      setError('')
    }
  };

  const toggleTodo = (id: number) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id == id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
    setError('')
  };
  const clearTodo = () => {
    setTodos([]);
  };

  return (
    <div className="max-w-md mx-auto p-4 bg-white rounded shadow">
      <div className="flex mb-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new Todo"
          className="flex-grow border border-gray-300 rounded-l px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        
        <button
          onClick={addTodo}
          className="bg-blue-600 text-white px-4 rounded-r hover:bg-blue-700 transition"
        >
          Add
        </button>
      </div>
      {error && <p className="text-red-500 mt-1">{error}</p>}

      <div>
        {todo.map((todo) => (
          <div
            key={todo.id}
            className="flex items-center justify-between mb-2 p-2 border rounded"
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
              className="mr-3 w-5 h-5"
            />
            {editingId === todo.id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="flex-grow border border-gray-300 rounded px-2 py-1 mr-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={saveEdit}
                  className="bg-green-500 text-white px-3 py-1 rounded mr-2 hover:bg-green-600 transition"
                >
                  Save
                </button>
                <button
                  onClick={cancelEdit}
                  className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500 transition"
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <span
                  className={`flex-grow ${
                    todo.completed ? "line-through text-gray-500" : "text-black"
                  }`}
                >
                  {todo.text}
                </span>
                <button
                  onClick={() => startEdit(todo.id, todo.text)}
                  className="text-blue-500 hover:underline mr-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="text-red-500 hover:underline"
                >
                  Delete
                </button>
              </>
            )}
          </div>
        ))}
      </div>

      <div className="mt-4">
        <button
          onClick={clearTodo}
          className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 transition"
        >
          Clear
        </button>
      </div>
    </div>
  );
};

export default Todo;
