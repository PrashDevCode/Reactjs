import React, { useState } from "react";
import "./FormPage.css";

const FormPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    location:""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword ||
      !formData.location
    ) {
      alert("All fields are required");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Password and Confirm Password must be same");
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="form-container">
      <div className="form-box">
        <h1>Login Page</h1>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter Your Full Name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter Your Email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter Your Password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Location</label>
            <input
              type="text"
              name="location"
              placeholder="Enter Your current location/city"
              value={formData.location}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="submit-btn">
            Register
          </button>
        </form>

        {submitted && (
          <div className="success">
            <h3>---- Registration Successful ----</h3>
            <p>Your Name: {formData.name}</p>
            <p>Your Email: {formData.email}</p>
            <p>Your Current Location: {formData.location}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FormPage;
