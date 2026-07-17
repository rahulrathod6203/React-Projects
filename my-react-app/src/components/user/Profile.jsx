import React, { useState } from "react";

const Profile = () => {
  const [profile, setProfile] = useState({
    name: "",
    email: "rahul@gmail.com",
    phone: "",
    address: "",
  });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(profile);

    // Call your API here
  };

  return (
    <>
      <hr />
      <div className="d-flex justify-content-center mt-4">
        <div className="border rounded-4 p-5 shadow-lg" style={{ width: "550px" }}>
          <h2 className="text-center">My Profile</h2>
          <hr />

          <form onSubmit={handleSubmit}>
            {/* Name & Email */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Full Name</label>
                <input
                  required
                  type="text"
                  className="form-control"
                  name="name"
                  placeholder="Enter your full name"
                  value={profile.name}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" value={profile.email} disabled />
              </div>
            </div>

            {/* Phone */}
            <div className="mb-3">
              <label className="form-label">Phone Number</label>
              <input
                required
                type="tel"
                className="form-control"
                name="phone"
                placeholder="Enter your phone number"
                value={profile.phone}
                onChange={handleChange}
              />
            </div>

            {/* Address */}
            <div className="mb-4">
              <label className="form-label">Address</label>
              <textarea
                required
                className="form-control"
                rows="3"
                name="address"
                placeholder="Enter your address"
                value={profile.address}
                onChange={handleChange}
              />
            </div>

            <button className="btn btn-primary w-100" type="submit">
              Save Profile
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Profile;
