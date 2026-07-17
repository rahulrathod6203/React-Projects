import React, { useState } from "react";

const AddLog = () => {
  const [periodLog, setPeriodLog] = useState({
    startDate: "",
    endDate: "",
    flowIntensity: "",
    notes: "",
  });

  const handleChange = (e) => {
    setPeriodLog({
      ...periodLog,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(periodLog);

    // Call your API here
  };

  return (
    <>
      <hr />
      <div className="d-flex justify-content-center mt-4">
        <div className="border rounded-4 p-5 shadow-lg" style={{ width: "550px" }}>
          <h2 className="text-center">Period Log Entry</h2>
          <hr />

          <form onSubmit={handleSubmit}>
            {/* Start & End Date */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Start Date</label>
                <input required type="date" className="form-control" name="startDate" value={periodLog.startDate} onChange={handleChange} />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">End Date</label>
                <input required type="date" className="form-control" name="endDate" value={periodLog.endDate} onChange={handleChange} />
              </div>
            </div>

            {/* Flow */}
            <div className="mb-3">
              <label className="form-label">Flow Intensity</label>

              <select required className="form-select" name="flowIntensity" value={periodLog.flowIntensity} onChange={handleChange}>
                <option value="">Select Flow Intensity</option>
                <option value="LIGHT">Light</option>
                <option value="MEDIUM">Medium</option>
                <option value="HEAVY">Heavy</option>
              </select>
            </div>

            {/* Notes */}
            <div className="mb-4">
              <label className="form-label">Notes</label>

              <textarea
                className="form-control"
                rows="2"
                name="notes"
                value={periodLog.notes}
                onChange={handleChange}
                placeholder="Enter any additional notes..."
              />
            </div>

            <button className="btn btn-primary w-100" type="submit">
              Save Period Log
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default AddLog;
