import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PeriodLog from "./PeriodLog";
import AddLog from "./AddLog";
import Profile from "./Profile";
import periodLogService from "../../services/periodLogService";

function QuickActions() {
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState("profile");

  const [periodLogs, setPeriodLogs] = useState([]);
  const [profileUpdated, setProfileUpdated] = useState(false);

  const handlePeriodLogs = async () => {
    try {
      const allLogs = await periodLogService.getAllLogs();
      console.log(allLogs.status);
      console.log(allLogs.data.content);
      setPeriodLogs(allLogs.data.content);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handlePeriodLogs();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-dark" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: "80px" }}>
      {/* Content */}
      <div className="mt-4">
        <div className="d-flex justify-content-between align-items-center">
          {/* Left Side */}
          <Link to="/dashboard" className="btn btn-dark">
            <i className="bi bi-arrow-left me-2"></i>
            Dashboard
          </Link>

          {/* Right Side */}
          <div className="d-flex flex-wrap gap-2">
            <button className="btn btn-dark" onClick={() => setCurrentPage("profile")}>
              <i className="bi bi-person-circle me-2"></i>
              Profile
            </button>

            <button className="btn btn-dark" onClick={() => setCurrentPage("logs")}>
              <i className="bi bi-clock-history me-2"></i>
              Log History
            </button>

            <button className="btn btn-dark" onClick={() => setCurrentPage("newlog")}>
              <i className="bi bi-plus-circle me-2"></i>
              New Log
            </button>
          </div>
        </div>
        {currentPage === "logs" &&
          (periodLogs.length > 0 ? (
            <PeriodLog periodLogs={periodLogs} />
          ) : (
            <>
              <hr />

              <div className="d-flex flex-column justify-content-center align-items-center" style={{ height: "70vh" }}>
                <h3 className="text-center text-muted mb-3">No Period Logs Found!</h3>

                <button className="btn btn-dark" onClick={() => setCurrentPage("newlog")}>
                  <i className="bi bi-plus-circle me-2"></i>
                  Add New Log
                </button>
              </div>
            </>
          ))}

        {currentPage === "newlog" && <AddLog />}

        {currentPage === "profile" &&
          (profileUpdated ? (
            <Profile />
          ) : (
            <>
              <hr />
              <div className="d-flex flex-column justify-content-center align-items-center" style={{ height: "70vh" }}>
                <h3 className="text-center text-muted mb-3">Profile Not Updated!</h3>

                <button
                  className="btn btn-dark"
                  onClick={() => {
                    setCurrentPage("profile");
                    setProfileUpdated(true);
                  }}
                >
                  <i className="bi bi-plus-circle me-2"></i>
                  Update Now
                </button>
              </div>
            </>
          ))}
      </div>
    </div>
  );
}

export default QuickActions;
