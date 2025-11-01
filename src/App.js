import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import ProtectedRoute from "./routes/protectedRoutes";
import RoleRoute from "./routes/route";

import AdminDashboard from "./pages/AdminDashboard";

import FarmerDashboard from "./pages/FarmerDashboard";
import NotFound from "./pages/NotFound";
import RecordsPage from "./pages/RecordsPage";
import AddEntryPage from "./pages/AddEntryPage";
import FarmersRecordPage from "./components/FarmersRecordPage";
import { LanguageProvider } from "./context/LanguageContext";
import AdminRecordsPage from "./pages/RecordsPage";

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <LanguageProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login setUser={setUser} />} />

          {/* Admin Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute user={user}>
                <RoleRoute allowedRole="admin">
                  <AdminDashboard />
                </RoleRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/add"
            element={
              <ProtectedRoute user={user}>
                <RoleRoute allowedRole="admin">
                  <AddEntryPage />
                </RoleRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/records"
            element={
              <ProtectedRoute user={user}>
                <RoleRoute allowedRole="admin">
                  <RecordsPage />
                </RoleRoute>
              </ProtectedRoute>
            }
          />

          {/* Farmer Routes */}
          <Route
            path="/farmer"
            element={
              <ProtectedRoute user={user}>
                <RoleRoute allowedRole="farmer">
                  <FarmerDashboard />
                </RoleRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/farmer/records"
            element={
              <ProtectedRoute user={user}>
                <RoleRoute allowedRole="farmer">
                  <FarmersRecordPage />
                </RoleRoute>
              </ProtectedRoute>
            }
          />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </LanguageProvider>
  );
}
