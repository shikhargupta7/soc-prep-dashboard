import { useState } from "react";
import { questions } from "../data/questions";

export default function Quiz() {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);

  const answer = (opt) => {
    if (opt === questions[i].answer) setScore(score + 1);
    setI(i + 1);
  };

  if (i >= questions.length)
    return <h2>🎯 Score: {score}/{questions.length}</h2>;

  return (
    <div>
      <h2>🧠 Quiz</h2>
      <p>{questions[i].q}</p>

      {questions[i].options.map((o) => (
        <button key={o} onClick={() => answer(o)}>
          {o}
        </button>
      ))}
    </div>
  );
}
