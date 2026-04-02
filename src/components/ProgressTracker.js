import { useState, useEffect } from "react";

const topics = ["Networking", "Linux", "SIEM", "Windows", "Security"];

export default function ProgressTracker() {
  const [data, setData] = useState({});

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("progress")) || {};
    setData(saved);
  }, []);

  const toggle = (t) => {
    const updated = { ...data, [t]: !data[t] };
    setData(updated);
    localStorage.setItem("progress", JSON.stringify(updated));
  };

  const percent =
    (Object.values(data).filter(Boolean).length / topics.length) * 100;

  return (
    <div>
      <h2>📊 Progress</h2>
      <div style={{ background: "#222", height: "10px" }}>
        <div style={{ width: percent + "%", background: "lime", height: "10px" }} />
      </div>

      {topics.map((t) => (
        <div key={t}>
          <input
            type="checkbox"
            checked={data[t] || false}
            onChange={() => toggle(t)}
          />
          {t}
        </div>
      ))}
    </div>
  );
}
