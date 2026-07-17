import axios from "axios";
import React, { useEffect, useState } from "react";

const PeriodLog = ({ periodLogs }) => {
  console.log(periodLogs);

  return (
    <div>
      <hr />
      <div className="container-fluid" style={{ maxHeight: "500px", overflowY: "auto" }}>
        <h4 className="text-center mb-3">Period Logs</h4>
        <table className="table table-striped table-hover table-sm">
          <thead className="table-dark sticky-top">
            <tr>
              <th>#</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Flow Intensity</th>
              <th>Created At</th>
              <th>Updated At</th>
              <th>Note</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {periodLogs?.map((logs) => (
              <tr key={logs.id}>
                <td>{logs.id}</td>
                <td>{logs.startDate}</td>
                <td>{logs.endDate}</td>
                <td>{logs.flowIntensity}</td>
                <td>{logs.createdAt}</td>
                <td>{logs.updatedAt}</td>
                <td>{logs.notes}</td>
                <td>
                  <button className="btn btn-danger btn-sm">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PeriodLog;
