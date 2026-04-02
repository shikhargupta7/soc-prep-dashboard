import { useState } from "react";

export default function Login({ setUser }) {
  const [name, setName] = useState("");

  const login = () => {
    localStorage.setItem("user", name);
    setUser(name);
  };

  return (
    <div style={{ padding: "50px" }}>
      <h2>🔐 SOC Login</h2>
      <input
        placeholder="Enter name"
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={login}>Login</button>
    </div>
  );
}
