import { useState } from "react";
import Login from "./components/Login";
import ProgressTracker from "./components/ProgressTracker";
import Quiz from "./components/Quiz";
import Planner from "./components/Planner";

function App() {
  const [user, setUser] = useState(localStorage.getItem("user"));

  if (!user) return <Login setUser={setUser} />;

  return (
    <div className="container">
      <h1>🛡 SOC Dashboard</h1>
      <h3>Welcome {user}</h3>

      <ProgressTracker />
      <Planner />
      <Quiz />
    </div>
  );
}

export default App;
