"use client";

import { useState } from "react";

export default function TaskCard({ task }: any) {
  const [completed, setCompleted] = useState(task.completed);

  return (
    <div
      onClick={() => setCompleted(!completed)}
      style={{
        border: "1px solid black",
        margin: "10px",
        padding: "10px",
        cursor: "pointer",
      }}
    >
      <h3>{task.title}</h3>
      <p>{completed ? "Completed" : "In Progress"}</p>
    </div>
  );
}