export default App;

import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function Home() {
  const [name, setName] = useState("");

  return (
    <div style={{ padding: "20px" }}>
      <h1>🏠 Home Page</h1>
      <p>Welcome! Type your name below:</p>

      <input
        type="text"
        placeholder="Enter your name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{
          padding: "8px",
          fontSize: "16px",
          border: "1px solid #ccc",
          borderRadius: "4px",
        }}
      />

      <div style={{ marginTop: "20px", fontSize: "18px", fontWeight: "bold", color: "#2c3e50" }}>
        {name ? `You typed: ${name}` : "Your name will appear here..."}
      </div>
    </div>
  );
}

function About() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>ℹ️ About Page</h1>
      <p>This page tells you more about our application and team.</p>
    </div>
