import React from "react";

const UserCard = () => {
  return (
    <div className="row  mb-4">
      <div className="col-3 col-sm-3 col-md-1">
        <div className="dashboard-metric-card card h-100 border-1 shadow-sm p-3">
          <div className="d-flex align-items-center justify-content-between mb-2">
            <span className="dashboard-metric-label text-secondary small fw-medium text-uppercase tracking-wider">Profile Status</span>
            <span className="badge bg-success-subtle text-success rounded-1 small fw-bold px-2 py-1">Active</span>
          </div>
          <h4 className="fw-bold m-0 text-dark tracking-tight">Verified</h4>
          <p className="dashboard-metric-desc text-muted small m-0 mt-1">Secured via Aura Auth</p>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
