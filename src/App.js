import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import HomePage from "./HomePage";
import AboutPage from "./AboutPage";
import GoogleFormPage from "./GoogleFormPage";
import DataContext from "./DataContext";

export default function App() {
  const [details, setDetails] = useState({
    Name: "Rajeswari",
    Branch: "IT",
    Degree: "B.Tech",
    Age: 20,
    Email: "raje@gmail.com",
    Phone: "9876543210",
    Address: "Chennai, India"
  });

  return (
    <DataContext.Provider value={{ details, setDetails }}>
      <Router>
        <nav style={{ padding: "15px", background: "purple", color: "white" }}>
          <Link style={{ marginRight: "20px", color: "white" }} to="/">Home</Link>
          <Link style={{ marginRight: "20px", color: "white" }} to="/about">About</Link>
          <Link style={{ color: "white" }} to="/google-form">Google Form</Link>
        </nav>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/google-form" element={<GoogleFormPage />} />
        </Routes>
      </Router>
    </DataContext.Provider>
  );
}
