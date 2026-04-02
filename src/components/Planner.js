import { useState } from "react";

export default function Planner() {
  const [task, setTask] = useState("");
  const [list, setList] = useState(
    JSON.parse(localStorage.getItem("plan")) || []
  );

  const add = () => {
    const updated = [...list, task];
    setList(updated);
    localStorage.setItem("plan", JSON.stringify(updated));
    setTask("");
  };

  return (
    <div>
      <h2>📅 Study Planner</h2>
      <input value={task} onChange={(e) => setTask(e.target.value)} />
      <button onClick={add}>Add</button>

      {list.map((t, i) => (
        <div key={i}>{t}</div>
      ))}
    </div>
  );
}
