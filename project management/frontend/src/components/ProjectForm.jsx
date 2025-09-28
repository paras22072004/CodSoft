import React, { useState } from "react";

function ProjectForm({ setProjects }) {
  const [name, setName] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:5000/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, deadline }),
    });
    const data = await res.json();
    setProjects(prev => [...prev, data]);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Project Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
      <button type="submit">Add Project</button>
    </form>
  );
}

export default ProjectForm;
