import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";

const socket = io(process.env.REACT_APP_API_URL);

const DataStatus = () => {
  // Load initial state from localStorage
  const [deviceId, setDeviceId] = useState(localStorage.getItem("deviceId") || null);
  const [count, setCount] = useState(parseInt(localStorage.getItem("count")) || 0);
  const [status, setStatus] = useState(localStorage.getItem("status") || "No Data");
  
  useEffect(() => {
    socket.on("dataUpdate", (data) => {
      setDeviceId(data.deviceId);
      setCount(data.count);
      setStatus(data.status);

      // Save to localStorage
      localStorage.setItem("deviceId", data.deviceId);
      localStorage.setItem("count", data.count);
      localStorage.setItem("status", data.status);
    });

    return () => socket.off("dataUpdate");
  }, []);

  // SVG circle parameters
  const radius = 70;
  const stroke = 8;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const progress = Math.min(count, 10); // max 10
  const strokeDashoffset = circumference - (progress / 10) * circumference;

  const statusColor = status === "Authenticated" ? "#4CAF50" : "#F44336";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "60px",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <h1
        style={{
          marginBottom: "40px",
          fontSize: "clamp(1.5rem, 5vw, 3rem)", // responsive
          textAlign: "center",
        }}
      >
        Device Status (Real-Time)
      </h1>

      {/* SVG Circle */}
      <svg height={radius * 2} width={radius * 2}>
        <circle
          stroke="#eee"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          stroke={statusColor}
          fill="transparent"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${circumference} ${circumference}`}
          style={{
            strokeDashoffset,
            transition: "stroke-dashoffset 0.5s ease",
          }}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <text
          x="50%"
          y="50%"
          dy="0.3em"
          textAnchor="middle"
          fontSize="24px"
          fill="#333"
        >
          {count}/10
        </text>
      </svg>

      {/* Device Info */}
      <div style={{ marginTop: "30px", textAlign: "center" }}>
        {deviceId && <h2 style={{ marginBottom: "15px" }}>Device ID: {deviceId}</h2>}
        <h2
          style={{
            padding: "8px 20px",
            borderRadius: "20px",
            backgroundColor: statusColor,
            color: "#fff",
            display: "inline-block",
            transition: "background-color 0.3s",
          }}
        >
          {status}
        </h2>
      </div>
    </div>
  );
};

export default DataStatus;
