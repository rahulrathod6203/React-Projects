import "./App.css";
import Homepage from "./components/home/Homepage";
import Header from "./components/home/Header";
import Login from "./components/auth/Login";
import { Route, Routes } from "react-router-dom";
import Register from "./components/auth/Register";
import Dashboard from "./components/user/Dashboard";
import PeriodLog from "./components/user/PeriodLog";

function App() {
  const name = "Rahul";
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/period-log" element={<PeriodLog />} />
      </Routes>
    </>
  );
}

export default App;
