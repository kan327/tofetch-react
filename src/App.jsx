import { useState, useEffect } from "react";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  // Ambil data dari backend
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const res = await fetch("https://tofetch-api.vercel.app/api/todo");
        const data = await res.json();
        setTodos(data.data);
      } catch (error) {
        console.error("Error fetching todos:", error);
      }
    };

    fetchTodos();
  }, []);

  // Tambah data baru
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title) return alert("Judul tidak boleh kosong");

    const newTodo = { task: title };

    try {
      const res = await fetch("https://tofetch-api.vercel.app/api/todo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTodo),
      });

      const data = await res.json();

      const createdTodo = data.data;

      setTodos([...todos, createdTodo]);
      setTitle("");
    } catch (error) {
      console.error("Error creating todo:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="card">
        <h1 className="card-header">
          Todo List
        </h1>

        <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="New todo..."
            className="input-base"
          />
          <button type="submit" className="btn-primary">
            Add
          </button>
        </form>

        <ul className="space-y-2">
          {todos.map((todo) => (
            <li key={todo._id} className="todo-item">
              <span className="text-gray-800">{todo.task}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

}
