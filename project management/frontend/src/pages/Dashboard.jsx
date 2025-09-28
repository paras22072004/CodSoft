import React, { useEffect, useState } from "react";
import ProjectForm from "../components/ProjectForm";
import ProjectList from "../components/ProjectList";

function Dashboard() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/projects")
      .then(res => res.json())
      .then(data => setProjects(data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>📌 Project Management Tool</h1>
      <ProjectForm setProjects={setProjects} />
      <ProjectList projects={projects} />
    </div>
  );
}

export default Dashboard;
