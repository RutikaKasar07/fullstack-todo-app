import React, { useState, useEffect } from 'react';
// import api from '../api/todoApi';
import api from '../api/todoApi';
// import TaskItem from '../components/TaskItem';
import TaskItem from '../components/TaskItem';

const Home = () => {
  const [tasks, setTasks] = useState([]);  // Store all tasks
  const [title, setTitle] = useState('');  // Store input value

  // Fetch tasks from backend
  const fetchTasks = async () => {
    try {
      const res = await api.get('/');
      setTasks(res.data);
    } catch (err) {
      console.error('Error fetching tasks:', err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add new task
  const addTask = async () => {
    if (!title.trim()) return;  // prevent empty task
    try {
      const res = await api.post('/', { title });
      setTasks([res.data, ...tasks]); // add new task to state
      setTitle(''); // clear input
    } catch (err) {
      console.error('Error adding task:', err);
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      await api.delete(`/${id}`);
      setTasks(tasks.filter(t => t.id !== id));
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  };

  // Toggle completed
  const toggleTask = async (id, completed) => {
    const task = tasks.find(t => t.id === id);
    try {
      const res = await api.put(`/${id}`, { title: task.title, completed });
      setTasks(tasks.map(t => t.id === id ? res.data : t));
    } catch (err) {
      console.error('Error updating task:', err);
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '50px auto', textAlign: 'center' }}>
      <h1>My To-Do App</h1>
      <div style={{ marginBottom: '20px' }}>
        <input 
          type="text" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          placeholder="Add new task" 
        />
        <button onClick={addTask}>Add</button>
      </div>
      <div>
        {tasks.map(task => (
          <TaskItem key={task.id} task={task} onDelete={deleteTask} onToggle={toggleTask} />
        ))}
      </div>
    </div>
  );
};

export default Home;
