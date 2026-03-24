import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Navbar() {

  const [mobile, setMobile] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const styles = {

    navbar: {
      width: "100%",
      background: "#4767ac",
      position: "sticky",
      top: 0,
      zIndex: 1000
    },

    container: {
      width: "100%",             
      padding: "18px 50px",     
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      color: "white",
      boxSizing: "border-box"
    },

    logo: {
      fontSize: "22px",
      fontWeight: "bold",
      letterSpacing: "1px"
    },

    links: {
      display: mobile ? (menuOpen ? "flex" : "none") : "flex",
      flexDirection: mobile ? "column" : "row",
      position: mobile ? "absolute" : "static",
      top: mobile ? "70px" : "auto",
      right: mobile ? "20px" : "50px",
      background: mobile ? "#111827" : "transparent",
      width: mobile ? "220px" : "auto",
      padding: mobile ? "20px" : "0",
      listStyle: "none",
      gap: mobile ? "20px" : "50px",   
      alignItems: mobile ? "flex-start" : "center",
      margin: 0
    },

    link: {
      textDecoration: "none",
      color: "white",
      fontSize: "16px",
      fontWeight: "500"
    },

    menuButton: {
      fontSize: "26px",
      cursor: "pointer",
      display: mobile ? "block" : "none"
    }

  };

  return (

    <nav style={styles.navbar}>

      <div style={styles.container}>

        <div style={styles.logo}>StudyTracker</div>

        <div
          style={styles.menuButton}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>

        <ul style={styles.links}>

          <li>
            <NavLink
              to="/"
              style={({ isActive }) => ({
                ...styles.link,
                color: isActive ? "#f7edfa" : "white"
              })}
            >
              Register
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/login"
              style={({ isActive }) => ({
                ...styles.link,
                color: isActive ? "#f1f5fa" : "white"
              })}
            >
              Login
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/dashboard"
              style={({ isActive }) => ({
                ...styles.link,
                color: isActive ? "#60a5fa" : "white"
              })}
            >
              Dashboard
            </NavLink>
          </li>

        </ul>

      </div>

    </nav>

  );
}