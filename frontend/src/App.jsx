import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState([]);

  const token = localStorage.getItem("token");

  // Fetch Todos
  const fetchTodos = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/todos",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTodos(res.data);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  // Create Todo
  const handleCreate = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/todos",
        { title },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTitle("");
      fetchTodos();
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  useEffect(() => {
    if (token) fetchTodos();
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1>Todo Dashboard</h1>

      <form onSubmit={handleCreate}>
        <input
          type="text"
          placeholder="Enter todo"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>{todo.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
