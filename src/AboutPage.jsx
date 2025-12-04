import React from "react";
import myImage from "./profile.jpg"; // <-- change the image name

export default function AboutPage() {
  const description = `I am a dedicated student pursuing a degree in Computer Science Engineering.
  I enjoy building web applications using React and JavaScript, and I'm constantly learning
  new technologies to become a better developer. I like solving problems, creating clean
  user interfaces, and working on projects that make a difference. In my free time, I explore
  design ideas, read about new tech, and practice competitive programming.`;

  return (
    <div
      style={{
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px",
        background: "#f3e9ff"
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          background: "#fff",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
          textAlign: "center",
          lineHeight: "1.75",
          fontSize: "17px"
        }}
      >
        {/* IMAGE */}
        <img
          src={myImage}
          alt="Profile"
          style={{
            width: "160px",
            height: "160px",
            borderRadius: "50%",
            objectFit: "cover",
            marginBottom: "20px",
            border: "4px solid #d9c1ff"
          }}
        />

        {/* HEADING */}
        <h1 style={{ fontSize: "28px", marginBottom: "18px", fontWeight: "700" }}>
          About Me
        </h1>

        {/* DESCRIPTION */}
        <p style={{ margin: 0, whiteSpace: "pre-line" }}>{description}</p>
      </div>
    </div>
  );
}
