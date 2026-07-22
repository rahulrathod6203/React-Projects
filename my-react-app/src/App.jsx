import "./App.css";
import Homepage from "./components/home/Homepage";
import Header from "./components/home/Header";
import Login from "./components/auth/Login";
import { Route, Routes } from "react-router-dom";
import Register from "./components/auth/Register";
import Dashboard from "./components/user/Dashboard";
import PeriodLog from "./components/user/PeriodLog";
import QuickActions from "./components/user/QuickActions";
import ProtectedRoute from "./components/routes/ProtectedRoute";

function App() {
  const name = "Rahul";
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Homepage />} />
        {/* <Route path="/" element={<Login />} />
        <Route path="/" element={<Register />} /> */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/quick-actions"
          element={
            <ProtectedRoute>
              <QuickActions />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;
