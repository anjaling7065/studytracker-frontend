import { NavLink } from "react-router-dom";
import { useState } from "react";

export default function Sidebar() {

  const [open, setOpen] = useState(true);

  const styles = {
    sidebar: {
      width: open ? "220px" : "70px",
      height: "100vh",
      background: "#111827",
      color: "white",
      padding: "20px 10px",
      position: "fixed",
      top: 0,
      left: 0,
      transition: "0.3s",
      zIndex: 1000   // 🔥 IMPORTANT (fix overlap)
    },

    toggleBtn: {
      position: "absolute",   // 🔥 fix position
      top: "15px",
      right: "-15px",
      background: "#111827",
      color: "white",
      borderRadius: "50%",
      width: "30px",
      height: "30px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      boxShadow: "0 2px 5px rgba(0,0,0,0.3)"
    },

    logo: {
      fontSize: open ? "20px" : "16px",
      fontWeight: "bold",
      marginBottom: "40px"
    },

    link: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "10px",
      textDecoration: "none",
      color: "white",
      borderRadius: "6px"
    }
  };

  return (
    <div style={styles.sidebar}>

      {/* Toggle Button */}
      <div
        style={styles.toggleBtn}
        onClick={() => setOpen(!open)}
      >
        ☰
      </div>

      {/* Logo */}
      <div style={styles.logo}>
        {open ? "StudyTracker" : "ST"}
      </div>

      {/* Links */}
      <NavLink
        to="/dashboard"
        style={({ isActive }) => ({
          ...styles.link,
          background: isActive ? "#1f2937" : "transparent"
        })}
      >
        📊 {open && "Dashboard"}
      </NavLink>

      <NavLink
        to="/tasks"
        style={({ isActive }) => ({
          ...styles.link,
          background: isActive ? "#1f2937" : "transparent"
        })}
      >
        📋 {open && "Tasks"}
      </NavLink>

      <NavLink
        to="/analytics"
        style={({ isActive }) => ({
          ...styles.link,
          background: isActive ? "#1f2937" : "transparent"
        })}
      >
        📈 {open && "Analytics"}
      </NavLink>

      <NavLink
        to="/profile"
        style={({ isActive }) => ({
          ...styles.link,
          background: isActive ? "#1f2937" : "transparent"
        })}
      >
        👤 {open && "Profile"}
      </NavLink>

    </div>
  );
}