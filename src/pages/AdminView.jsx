import React, { useState } from "react";
import { useQuestions } from "../QuestionsContext";

const AdminView = () => {
  const { questions, addQuestion, editQuestion, deleteQuestion } = useQuestions();

  const [form, setForm] = useState({ question: "", answer: "", codeBlock: "" });
  const [editId, setEditId] = useState(null);

  const handleInputChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleAddOrUpdate = () => {
    if (editId) {
      editQuestion(editId, { 
        question: form.question, 
        answer: form.answer, 
        codeBlocks: form.codeBlock ? [form.codeBlock] : [] 
      });
      setEditId(null);
    } else {
      addQuestion({
        question: form.question,
        answer: form.answer,
        codeBlocks: form.codeBlock ? [form.codeBlock] : [],
      });
    }
    setForm({ question: "", answer: "", codeBlock: "" });
  };

  const handleEdit = (id) => {
    const q = questions.find(q => q.id === id);
    if (q) {
      setForm({ question: q.question, answer: q.answer, codeBlock: q.codeBlocks[0] || "" });
      setEditId(id);
    }
  };

  const handleDelete = (id) => {
    deleteQuestion(id);
    if (editId === id) {
      setEditId(null);
      setForm({ question: "", answer: "", codeBlock: "" });
    }
  };

  return (
    <div>
      <h2>Admin Panel - Manage Questions</h2>

      <div>
        <h3>{editId ? "Edit Question" : "Add New Question"}</h3>
        <input
          type="text"
          name="question"
          placeholder="Question"
          value={form.question}
          onChange={handleInputChange}
          style={{ width: "100%", marginBottom: "8px" }}
        />
        <textarea
          name="answer"
          placeholder="Answer"
          rows={5}
          value={form.answer}
          onChange={handleInputChange}
          style={{ width: "100%", marginBottom: "8px" }}
        />
        <textarea
          name="codeBlock"
          placeholder="Code block (optional)"
          rows={4}
          value={form.codeBlock}
          onChange={handleInputChange}
          style={{ width: "100%", marginBottom: "8px", fontFamily: "monospace" }}
        />
        <button onClick={handleAddOrUpdate}>
          {editId ? "Update Question" : "Add Question"}
        </button>
        {editId && (
          <button
            onClick={() => {
              setEditId(null);
              setForm({ question: "", answer: "", codeBlock: "" });
            }}
            style={{ marginLeft: "10px" }}
          >
            Cancel
          </button>
        )}
      </div>

      <hr />

      <h3>Existing Questions</h3>
      <ul>
        {questions.map(q => (
          <li key={q.id} style={{ marginBottom: "12px" }}>
            <strong>{q.question}</strong>
            <p>{q.answer}</p>
            {q.codeBlocks.length > 0 && (
              <pre style={{ background: "#eee", padding: "8px" }}>
                {q.codeBlocks.join("\n")}
              </pre>
            )}
            <button onClick={() => handleEdit(q.id)}>Edit</button>
            <button
              onClick={() => handleDelete(q.id)}
              style={{ marginLeft: "8px", color: "red" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminView;
