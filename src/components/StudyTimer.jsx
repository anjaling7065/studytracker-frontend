import { useState, useEffect } from "react";

export default function StudyTimer() {

  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (running) {
      interval = setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [running]);

  
  const formatTime = () => {
    const hrs = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");

    return `${hrs}:${mins}:${secs}`;
  };

  const getHours = () => (seconds / 3600).toFixed(2);

  return (

    <div style={styles.container}>

      
      <div style={styles.left}>
        <h3 style={styles.title}>⏱ Study Timer</h3>
        <h1 style={styles.time}>{formatTime()}</h1>
        <p style={styles.hours}>📊 {getHours()} hrs</p>
      </div>

      
      <div style={styles.right}>

        <button
          style={{ ...styles.btn, background: "#22c55e" }}
          onClick={() => setRunning(true)}
        >
          Start
        </button>

        <button
          style={{ ...styles.btn, background: "#f59e0b" }}
          onClick={() => setRunning(false)}
        >
          Stop
        </button>

        <button
          style={{ ...styles.btn, background: "#ef4444" }}
          onClick={() => {
            setSeconds(0);
            setRunning(false);
          }}
        >
          Reset
        </button>

      </div>

    </div>
  );
}

const styles = {

  container: {
    width: "100%",
    marginTop: "20px",
    background: "#f8fafc",
    borderRadius: "10px",
    padding: "20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    boxShadow: "0 5px 15px rgba(0,0,0,0.05)"
  },

  left: {
    display: "flex",
    flexDirection: "column",
    gap: "5px"
  },

  title: {
    margin: 0,
    fontSize: "18px",
    color: "#111827"
  },

  time: {
    margin: 0,
    fontSize: "32px",
    fontWeight: "bold",
    color: "#6366f1"
  },

  hours: {
    margin: 0,
    fontSize: "14px",
    color: "#6b7280"
  },

  right: {
    display: "flex",
    gap: "10px",
    marginTop: "10px"
  },

  btn: {
    padding: "8px 14px",
    border: "none",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold"
  }

};