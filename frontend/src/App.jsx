import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingId, setEditingId] = useState(null);
const [editText, setEditText] = useState("");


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

  const handleDelete = async (id) => {
  try {
    await axios.delete(
      `http://localhost:5000/api/todos/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchTodos();
  } catch (err) {
    console.error(err.response?.data || err.message);
  }
};

  const handleToggle = async (id, completed) => {
  try {
    await axios.put(
      `http://localhost:5000/api/todos/${id}`,
      { completed: !completed },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchTodos();
  } catch (err) {
    console.error(err.response?.data || err.message);
  }
};

  const handleUpdate = async (id, newTitle) => {
  try {
    await axios.put(
      `http://localhost:5000/api/todos/${id}`,
      { title: newTitle },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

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
          <li key={todo._id}>

  {editingId === todo._id ? (
    <>
      <input
        value={editText}
        onChange={(e) => setEditText(e.target.value)}
      />

      <button
        onClick={() => {
          handleUpdate(todo._id, editText);
          setEditingId(null);
        }}
      >
        Save
      </button>

      <button onClick={() => setEditingId(null)}>
        Cancel
      </button>
    </>
  ) : (
    <>
      <span
        onClick={() => handleToggle(todo._id, todo.completed)}
        style={{
          textDecoration: todo.completed ? "line-through" : "none",
          cursor: "pointer",
          marginRight: "10px",
        }}
      >
        {todo.title}
      </span>

      <button
        onClick={() => {
          setEditingId(todo._id);
          setEditText(todo.title);
        }}
      >
        Edit
      </button>

      <button onClick={() => handleDelete(todo._id)}>
        Delete
      </button>
    </>
  )}

</li>



        ))}
      </ul>
    </div>
  );
}

export default App;
