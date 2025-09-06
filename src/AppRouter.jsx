import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import UserView from "./pages/UserView";
import AdminView from "./pages/AdminView";
import Login from "./pages/Login";
import { useAuth } from "./AuthContext";

const RequireAuth = ({ children }) => {
  const { user } = useAuth();
  if (!user) {
    // Redirect to login if no user logged in
    return <Navigate to="/login" replace />;
  }
  return children;
};

const AppRouter = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<UserView />} />
        <Route 
          path="/admin" 
          element={
            <RequireAuth>
              <AdminView />
            </RequireAuth>
          } 
        />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
};

export default AppRouter;
