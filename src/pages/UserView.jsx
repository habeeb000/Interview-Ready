import React from "react";
import { useQuestions } from "../QuestionsContext";

const UserView = () => {
  const { questions } = useQuestions();

  return (
    <div>
      <h2>Interview Questions</h2>
      <ul>
        {questions.map(q => (
          <li key={q.id} style={{ marginBottom: "16px" }}>
            <strong>{q.question}</strong>
            <p>{q.answer}</p>
            {q.codeBlocks.length > 0 && (
              <pre style={{ background: "#eee", padding: "8px", fontFamily: "monospace" }}>
                {q.codeBlocks.join("\n")}
              </pre>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserView;
