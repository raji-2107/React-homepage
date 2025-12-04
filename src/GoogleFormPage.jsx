import React, { useState, useContext } from "react";
import DataContext from "./DataContext";
import { useNavigate } from "react-router-dom";

export default function GoogleFormPage() {
  const { setDetails } = useContext(DataContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    Name: "",
    Branch: "",
    Degree: "",
    Age: "",
    Email: "",
    Phone: "",
    Address: ""
  });

  const [errors, setErrors] = useState({});

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function validate() {
    let tempErrors = {};
    if (!form.Name) tempErrors.Name = "Name is required";
    if (!form.Branch) tempErrors.Branch = "Branch is required";
    if (!form.Degree) tempErrors.Degree = "Degree is required";

    if (!form.Age) {
      tempErrors.Age = "Age is required";
    } else if (isNaN(form.Age) || form.Age < 18 || form.Age > 100) {
      tempErrors.Age = "Enter a valid age (18-100)";
    }

    if (!form.Email) {
      tempErrors.Email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.Email)) {
      tempErrors.Email = "Invalid email format";
    }

    if (!form.Phone) {
      tempErrors.Phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(form.Phone)) {
      tempErrors.Phone = "Phone must be 10 digits";
    }

    if (!form.Address) tempErrors.Address = "Address is required";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  }

  function submit(e) {
    e.preventDefault();
    if (validate()) {
      setDetails(form); // update global details
      navigate("/"); // redirect to homepage
    }
  }

  return (
    <div className="page-container">
      <div className="card">
        <h1 className="title">Google Form</h1>
        <form onSubmit={submit}>
          {Object.keys(form).map((field) => (
            <div key={field} style={{ marginBottom: "15px" }}>
              <label>{field}:</label>
              <input
                type="text"
                name={field}
                value={form[field]}
                onChange={update}
                style={{ display: "block", width: "100%", padding: "8px", marginTop: "5px" }}
              />
              {errors[field] && (
                <span style={{ color: "red", fontSize: "14px" }}>{errors[field]}</span>
              )}
            </div>
          ))}
          <button type="submit" style={{ padding: "10px 20px", background: "purple", color: "white", border: "none", borderRadius: "5px" }}>
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
