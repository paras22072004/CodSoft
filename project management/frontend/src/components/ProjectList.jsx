import React from "react";

function ProjectList({ projects }) {
  return (
    <ul>
      {projects.map((p) => (
        <li key={p._id}>
          {p.name} - Deadline: {new Date(p.deadline).toLocaleDateString()}
        </li>
      ))}
    </ul>
  );
}

export default ProjectList;
