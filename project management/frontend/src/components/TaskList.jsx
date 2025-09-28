import React, { useEffect, useState } from "react";

function TaskList({ projectId }) {
  const [tasks, setTasks] = useState([]);

  // fetch tasks of project
  useEffect(() => {
    fetch(`http://localhost:5000/api/tasks/${projectId}`)
      .then((res) => res.json())
      .then((data) => setTasks(data));
  }, [projectId]);

  // update task status
  const updateStatus = async (taskId, newStatus) => {
    const res = await fetch(`http://localhost:5000/api/tasks/${taskId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    const updatedTask = await res.json();

    setTasks((prev) =>
      prev.map((t) => (t._id === updatedTask._id ? updatedTask : t))
    );
  };

  return (
    <div style={{ marginTop: "10px" }}>
      <h3>📌 Tasks</h3>
      <ul>
        {tasks.map((t) => (
          <li key={t._id}>
            {t.title} (Deadline:{" "}
            {t.deadline ? new Date(t.deadline).toLocaleDateString() : "No Date"})
            {" "} - Status: {t.status}
            <select
              value={t.status}
              onChange={(e) => updateStatus(t._id, e.target.value)}
              style={{ marginLeft: "10px" }}
            >
              <option value="Pending">Pending</option>
              <option value="In-Progress">In-Progress</option>
              <option value="Done">Done</option>
            </select>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
