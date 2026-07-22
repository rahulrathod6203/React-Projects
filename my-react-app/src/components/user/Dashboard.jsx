import { Link } from "react-router-dom";
import { getEmail } from "../../utils/authUtils";
import { useEffect, useState } from "react";
import userService from "../../services/UserService";

function Dashboard() {
  const [userProfile, setUserprofile] = useState();

  const loadProfile = async () => {
    const profile = await userService.getProfile();
    setUserprofile(profile.data);
  };

  useEffect(() => loadProfile, []);
  return (
    <div className="container" style={{ paddingTop: "70px" }}>
      {/* Welcome Banner */}
      <div className="text-white rounded-3 p-5 shadow-sm" style={{ backgroundColor: "#212529" }}>
        <h2 className="fw-bold">Hello, {userProfile?.name} 👋</h2>
        <p className="text-white-50 mb-0">Welcome back! Here's a quick overview of your health records.</p>
      </div>

      {/* Dashboard Header */}
      <div className="d-flex justify-content-between align-items-center mt-4 mb-3">
        <h3 className="fw-bold">Dashboard Overview</h3>

        <Link to="/quick-actions" className="btn btn-dark">
          <i className="bi bi-lightning-charge-fill me-2"></i>
          Quick Actions
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="row g-3">
        <div className="col-md-3 col-sm-6">
          <div className="card shadow-sm h-100 p-3">
            <div className="d-flex justify-content-between mb-2">
              <small className="text-secondary text-uppercase">Profile Status</small>
              {userProfile?.active === true ? (
                <span className="badge bg-success">Active</span>
              ) : (
                <span className="badge bg-danger">In-active</span>
              )}
            </div>

            <h4 className="fw-bold mb-1">Verified</h4>

            <small className="text-muted">Secured via Aura Auth</small>
          </div>
        </div>

        <div className="col-md-3 col-sm-6">
          <div className="card shadow-sm h-100 p-3">
            <div className="d-flex justify-content-between mb-2">
              <small className="text-secondary text-uppercase">Wellness Cycle</small>

              <small className="fw-bold">01 / Index</small>
            </div>

            <h4 className="fw-bold mb-1">Day 14</h4>

            <small className="text-muted">Perfectly on track</small>
          </div>
        </div>

        <div className="col-md-3 col-sm-6">
          <div className="card shadow-sm h-100 p-3">
            <div className="d-flex justify-content-between mb-2">
              <small className="text-secondary text-uppercase">Logged Symptoms</small>

              <small className="fw-bold">02 / Diagnostic</small>
            </div>

            <h4 className="fw-bold mb-1">To be loaded</h4>

            <small className="text-muted">No anomalies flagged</small>
          </div>
        </div>

        <div className="col-md-3 col-sm-6">
          <div className="card shadow-sm h-100 p-3">
            <div className="d-flex justify-content-between mb-2">
              <small className="text-secondary text-uppercase">Member Since</small>

              <small className="fw-bold">03 / Ledger</small>
            </div>

            <h4 className="fw-bold mb-1">{userProfile?.createdAt}</h4>

            <small className="text-muted">Premium Tier Account</small>
          </div>
        </div>
      </div>

      {/* Overview Section */}
      <div className="row mt-4">
        {/* Recent Activity */}
        <div className="col-lg-8 mb-3">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="fw-bold">Recent Activity</h5>

              <hr />

              <ul className="list-group list-group-flush">
                <li className="list-group-item">
                  ✅ Last period log added on <strong>15 July 2026</strong>
                </li>

                <li className="list-group-item">✅ Profile updated successfully.</li>

                <li className="list-group-item">✅ No active symptoms reported.</li>

                <li className="list-group-item">✅ Account secured with JWT Authentication.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Health Summary */}
        <div className="col-lg-4 mb-3">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="fw-bold">Health Summary</h5>

              <hr />

              <p>
                <strong>Current Cycle:</strong> Day 14
              </p>

              <p>
                <strong>Total Logs:</strong> 18
              </p>

              <p>
                <strong>Active Symptoms:</strong> 0
              </p>

              <p>
                <strong>Status:</strong> <span className="badge bg-success">Healthy</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
