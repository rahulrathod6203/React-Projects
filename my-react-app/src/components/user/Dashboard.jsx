import { Link } from "react-router-dom";
import PeriodLog from "./PeriodLog";
import { getAllPeriodLogs } from "../service/UserService";
import { useEffect, useState } from "react";
import AddLog from "./AddLog";
import Profile from "./Profile";

function Dashboard() {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [periodLogs, setPeriodLogs] = useState([]);

  const handlePeriodLogs = async () => {
    const allLogs = await getAllPeriodLogs();
    setPeriodLogs(allLogs);
  };

  useEffect(() => {
    handlePeriodLogs();
  }, []);
  return (
    <div className="container-fluid row mt-5 mx-0">
      <div className="text-white rounded-3 p-5 mb-3 mt-4 shadow-sm" style={{ backgroundColor: "#212529" }}>
        <h2 className="fw-bold mb-3">Good Afternoon, Rahul 👋</h2>

        <p className="text-white-50 mb-0">Welcome back! Here's a quick overview of your health records.</p>
      </div>
      <div className="mt-3 col-2 ">
        <h2 className="text-center">Quick Actions</h2>
        <hr />
        <ul className="nav flex-column">
          <li className="nav-item mb-2">
            <a className="btn btn-outline-dark w-100" onClick={() => setCurrentPage("dashboard")}>
              Dashboard
            </a>
          </li>
          <li className="nav-item mb-2">
            <a className="btn btn-outline-dark w-100" onClick={() => setCurrentPage("logs")}>
              View Log History
            </a>
          </li>
          <li className="nav-item mb-2">
            <a className="btn btn-outline-dark w-100" onClick={() => setCurrentPage("newlog")}>
              Add new Log
            </a>
          </li>
          <li className="nav-item mb-2">
            <a className="btn btn-outline-dark w-100" onClick={() => setCurrentPage("profile")}>
              Profile
            </a>
          </li>
        </ul>
      </div>

      <div className=" col-10">
        <div className=" py-3 ">
          {/* Statistics */}

          <div className="row g-4">
            {/* Total Period Logs */}
            <div className="col-md-4">
              <div
                className="card shadow-sm h-100 border-0 text-dark"
                style={{
                  background: "linear-gradient(135deg, #FF6A88 0%, #FF99AC 100%)",
                }}
              >
                <div className="card-body">
                  <h6 className="text-dark-50 mb-2">Total Period Logs</h6>
                  <h2 className="fw-bold mb-0">24</h2>
                </div>
              </div>
            </div>

            {/* This Month Logs */}
            <div className="col-md-4">
              <div
                className="card shadow-sm h-100 border-0 text-dark"
                style={{
                  background: "linear-gradient(135deg, #FF6A88 0%, #FF99AC 100%)",
                }}
              >
                <div className="card-body">
                  <h6 className="text-dark-50 mb-2">This Month Logs</h6>
                  <h2 className="fw-bold mb-0">2</h2>
                </div>
              </div>
            </div>

            {/* Next Cycle */}
            <div className="col-md-4">
              <div
                className="card shadow-sm h-100 border-0 text-dark"
                style={{
                  background: "linear-gradient(135deg, #FF6A88 0%, #FF99AC 100%)",
                }}
              >
                <div className="card-body">
                  <h6 className="text-dark-50 mb-2">Next Cycle</h6>
                  <h2 className="fw-bold mb-0">02 Aug 2026</h2>
                </div>
              </div>
            </div>
          </div>
          {/* Different pages */}
          {currentPage === "logs" && (
            <div className=" shadow-sm  mt-3">
              <div className="card-body">
                <PeriodLog periodLogs={periodLogs} />
              </div>
            </div>
          )}

          {currentPage === "newlog" && <AddLog />}

          {currentPage === "profile" && <Profile />}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
