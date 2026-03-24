import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { useState } from "react";

export default function StudyCalendar() {

  const [date, setDate] = useState(new Date());

  return (

    <div style={styles.wrapper}>

      {/* LEFT: CALENDAR */}
      <div style={styles.container}>

        <h3>📅 Study Calendar</h3>

        <Calendar
          onChange={setDate}
          value={date}
        />

        <p style={{ marginTop: "10px" }}>
          Selected: {date.toDateString()}
        </p>

      </div>

      {/* RIGHT: SIDE PANEL */}
      <div style={styles.sidePanel}>

        <h3>📊 Daily Info</h3>

        <p>📚 Study Hours: 3 hrs</p>
        <p>🔥 Streak: 5 days</p>
        <p>🎯 Goal: 4 hrs/day</p>

        <div style={styles.tip}>
          💡 Tip: Consistency is more important than intensity!
        </div>

      </div>

    </div>

  );

}

const styles = {

  wrapper: {
    display: "flex",
    gap: "20px",
    marginTop: "20px",
    flexWrap: "wrap" // mobile responsive
  },

  container: {
    flex: 1,
    minWidth: "300px",
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
  },

  sidePanel: {
    flex: 1,
    minWidth: "250px",
    background: "#f8fafc",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.08)"
  },

  tip: {
    marginTop: "15px",
    padding: "10px",
    background: "#e0e7ff",
    borderRadius: "8px",
    fontSize: "14px"
  }

};