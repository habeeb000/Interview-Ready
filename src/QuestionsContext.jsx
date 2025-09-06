import React, { createContext, useState, useContext, useEffect } from "react";

const QuestionsContext = createContext(null);

export const QuestionsProvider = ({ children }) => {
  // Load initial questions from localStorage or default sample
  const [questions, setQuestions] = useState(() => {
    const stored = localStorage.getItem("questions");
    return stored
      ? JSON.parse(stored)
      : [
          {
            id: 1,
            question: "What is React?",
            answer: "React is a JavaScript library for building user interfaces.",
            codeBlocks: ['console.log("Hello React!");'],
          },
        ];
  });

  // Save questions to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("questions", JSON.stringify(questions));
  }, [questions]);

  // Add a question
  const addQuestion = (newQuestion) => {
    setQuestions((prev) => [...prev, { ...newQuestion, id: Date.now() }]);
  };

  // Edit a question by id
  const editQuestion = (id, updatedQuestion) => {
    setQuestions((prev) =>
      prev.map((q) => (q.id === id ? { ...q, ...updatedQuestion } : q))
    );
  };

  // Delete a question by id
  const deleteQuestion = (id) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  return (
    <QuestionsContext.Provider
      value={{ questions, addQuestion, editQuestion, deleteQuestion }}
    >
      {children}
    </QuestionsContext.Provider>
  );
};

// Custom hook for easy usage
export const useQuestions = () => useContext(QuestionsContext);
