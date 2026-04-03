import React, { useState } from 'react';
import index from './index.css';
function TodoList() {
  const [tasks, setTasks] = useState(["Sample Task 1", "Sample Task 2"]); // Initial tasks
  const [newTask, setNewTask] = useState("");

  function handleInputChange(event) {
    setNewTask(event.target.value); // Update newTask state as user types //تحديث حالة المهمة الجديدة أثناء الكتابة
  }

  function addTask() {
    if (newTask.trim() !== "") { // Prevent adding empty tasks //تأكد إنو   مش فاضي أو فيه مسافات بس
      setTasks([...tasks, newTask]); // Add new task to the list //أضف المهمة الجديدة للقائمة
      setNewTask(""); // Clear input field after adding //افرغ حقل الإدخال بعد الإضافة
    }
  }

  function deleteTask(index) {
    setTasks(tasks.filter((_, i) => i !== index));    // Remove task at the specified index //احذف المهمة في الفهرس المحدد
  }

  function moveTaskUp(index) {
    if (index === 0) return; // Can't move the first task up //ما تقدر تحرك أول مهمة لفوق
    const updated = [...tasks]; // Create a copy of the tasks array //أنشئ نسخة من مصفوفة المهام
    [updated[index - 1], updated[index]] = [updated[index], updated[index - 1]]; // Swap the task with the one above it //بدل المهمة مع اللي فوقها
    setTasks(updated); // Update the tasks state with the new order //حدث حالة المهام بالترتيب الجديد
  }

  function moveTaskDown(index) {
    if (index === tasks.length - 1) return; // Can't move the last task down //ما تقدر تحرك آخر مهمة لتحت
    const updated = [...tasks]; // Create a copy of the tasks array //أنشئ نسخة من مصفوفة المهام
    [updated[index + 1], updated[index]] = [updated[index], updated[index + 1]]; // Swap the task with the one below it //بدل المهمة مع اللي تحتها
    setTasks(updated); // Update the tasks state with the new order //حدث حالة المهام بالترتيب الجديد
  }

  return (
    <div className="todo-list">
      <h1>To-Do List</h1>
      <div>
        <input
          type="text"
          placeholder="Enter a task..."
          value={newTask}
          onChange={handleInputChange}
        />
        <button className='add-button' onClick={addTask}>Add Task</button>
      </div>
      <ol>
        {tasks.map((task, index) => (
          <li key={index}>
            <span className="text">{task}</span>
            <button className='delete-button' onClick={() => deleteTask(index)}>Delete</button>
            <button className='move-up-button' onClick={() => moveTaskUp(index)}>☝️</button>
            <button className='move-down-button' onClick={() => moveTaskDown(index)}>👇</button>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default TodoList;