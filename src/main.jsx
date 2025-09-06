import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from "./AuthContext";
import { QuestionsProvider } from "./QuestionsContext";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
         <QuestionsProvider>
            <App />
      </QuestionsProvider>
    </AuthProvider>
  </StrictMode>,
)
