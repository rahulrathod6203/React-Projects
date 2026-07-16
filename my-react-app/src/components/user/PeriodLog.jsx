import axios from "axios";
import React, { useEffect, useState } from "react";

const PeriodLog = ({ periodLogs }) => {
  return (
    <div>
      <h3>Period Logs</h3>
      <hr />
      <div className="container">
        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Flow Intensity</th>
              <th>Created At</th>
              <th>Updated At</th>
              <th>Notes</th>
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
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PeriodLog;
