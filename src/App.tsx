import React, { useState } from "react";
import { Layout } from "antd";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/layout/Sidebar";
import AppHeader from "./components/layout/Header";
import Dashboard from "./pages/AdminCRM";
import Login from "./components/login";
import Admins from "./pages/adminlar";
import Groups from "./pages/guruhlar";
import Courses from "./pages/kurslar";
import Managers from "./pages/menagerlar";
import Teachers from "./pages/ustozlar";
import Students from "./pages/studentlar";
import Payments from "./pages/payment";
import Profile from "./pages/profile";
import Cookies from 'js-cookie';

const { Content } = Layout;

// Protected Route component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const token = Cookies.get('token');
  return token ? <>{children}</> : <Navigate to="/login" replace />;
};

const App: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const token = Cookies.get('token');
  const [isLoggedIn, setIsLoggedIn] = useState(!!token);

  if (!isLoggedIn) {
    return (
      <Router>
        <Routes>
          <Route 
            path="/login" 
            element={<Login onLoginSuccess={() => setIsLoggedIn(true)} />} 
          />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <Layout className="min-h-screen">
        <Sidebar collapsed={collapsed} />
        <Layout className={`${collapsed ? "ml-20" : "ml-64"} transition-all duration-300`}>
          <AppHeader collapsed={collapsed} setCollapsed={setCollapsed} />
          <Content className="m-4 p-6 bg-white rounded-lg shadow-sm min-h-[80vh]">
            <Routes>
              <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/messages" element={<ProtectedRoute><Messages /></ProtectedRoute>} />
              <Route path="/admins" element={<ProtectedRoute><Admins /></ProtectedRoute>} />
              <Route path="/managers" element={<ProtectedRoute><Managers /></ProtectedRoute>} />
              <Route path="/teachers" element={<ProtectedRoute><Teachers /></ProtectedRoute>} />
              <Route path="/students" element={<ProtectedRoute><Students /></ProtectedRoute>} />
              <Route path="/groups" element={<ProtectedRoute><Groups /></ProtectedRoute>} />
              <Route path="/courses" element={<ProtectedRoute><Courses /></ProtectedRoute>} />
              <Route path="/payments" element={<ProtectedRoute><Payments /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
              <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Content>
        </Layout>
      </Layout>
    </Router>
  );
};

export default App;