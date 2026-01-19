import React, { type JSX } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import DashboardLayout from "./layouts/DashboardLayout";
import { getCurrentUser } from "./utils/Auth";
import RoleSelect from "./pages/RoleSelect";
import TeacherLogin from "./pages/TeacherLogin";
import StudentLogin from "./pages/StudentLogin";
import TeacherLayout from "./layouts/TeacherLayout";

const PrivateRoute: React.FC<{ children: JSX.Element }> = ({ children }) => {
  const user = getCurrentUser();

  if (!user) {
    return <Navigate to="/auth/admin/login" replace />;
  }

  const currentPath = window.location.pathname;

  if (user.role === "teacher" && currentPath.startsWith("/admin")) {
    return <Navigate to="/teacher/dashboard" replace />;
  }

  // if ((user.role === 'admin' || user.role === 'superadmin') && currentPath.startsWith('/teacher')) {
  //   return <Navigate to="/admin/dashboard" replace />;
  // }

  return children;
};

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<RoleSelect />} />

      <Route path="/auth/admin/login" element={<Login />} />
      <Route path="/auth/teacher/login" element={<TeacherLogin />} />
      <Route path="/auth/student/login" element={<StudentLogin />} />

      <Route
        path="/*"
        element={
          <PrivateRoute>
            <DashboardLayout />
          </PrivateRoute>
        }
      />
      <Route
        path="/teacher/*"
        element={
          <PrivateRoute>
            <TeacherLayout />
          </PrivateRoute>
        }
      />

      {/* <Route path="/" element={<Navigate to="/dashboard" replace />} /> */}
    </Routes>
  );
};

export default App;
