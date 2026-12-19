import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./pages/login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Tasks from "./pages/Tasks.jsx";
import Profile from "./pages/Profile.jsx";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  return token ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
      <BrowserRouter>
          <Routes>
              <Route path="/" element={<Navigate to="/login" />} />

              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              <Route
                  path="/dashboard"
                  element={
                      <ProtectedRoute>
                          <Dashboard />
                      </ProtectedRoute>
                  }
              />

              <Route
                  path="/tasks"
                  element={
                      <ProtectedRoute>
                          <Tasks />
                      </ProtectedRoute>
                  }
              />

              <Route
                  path="/profile"
                  element={
                      <ProtectedRoute>
                          <Profile />
                      </ProtectedRoute>
                  }
              />
          </Routes>
      </BrowserRouter>
  );
}

export default App;