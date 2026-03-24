import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import StudyCalendar from "../components/StudyCalender";
import WeeklyGraph from "../components/WeeklyGraph";
import StudyTimer from "../components/StudyTimer";


export default function Dashboard() {

  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [subject, setSubject] = useState("");
  const [hours, setHours] = useState("");
  const [studyList, setStudyList] = useState([]);
  const [dark, setDark] = useState(false);

  
  useEffect(() => {

    const token = localStorage.getItem("token");
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!token) {
      navigate("/login");
      return;
    }

    setUser(currentUser);

    fetch("http://localhost:5000/dashboard", {
      headers: {
        Authorization: token
      }
    })
      .then(res => res.json())
      .then(data => console.log("Protected:", data))
      .catch(err => console.log(err));

  }, [navigate]);


  
  const addStudy = () => {

    if (!subject || !hours) return;

    const newStudy = {
      subject,
      hours: Number(hours),
      date: new Date().toLocaleDateString()
    };

    setStudyList(prev => [...prev, newStudy]);

    setSubject("");
    setHours("");
  };

  
  const deleteRecord = (index) => {
    setStudyList(prev => prev.filter((_, i) => i !== index));
  };


  const totalHours = studyList.reduce((sum, item) => sum + item.hours, 0);

  const uniqueDays = new Set(studyList.map(s => s.date));
  const streak = uniqueDays.size;


  const badges = [];
  if (totalHours >= 10) badges.push("📘 Beginner Learner");
  if (totalHours >= 30) badges.push("📗 Serious Student");
  if (totalHours >= 60) badges.push("📕 Study Master");

  const weeklyHours = [2, 4, 3, 5, 1, 6, 2];

  
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  return (

    <div style={{ ...styles.container, background: dark ? "#0f172a" : "#f1f5f9" }}>

      <div style={styles.dashboard}>

      
        <div style={styles.header}>
          <h2>📊 Study Dashboard</h2>

          <button
            style={styles.darkBtn}
            onClick={() => setDark(!dark)}
          >
            {dark ? "☀ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        
        {user && (
          <div style={styles.userCard}>
            <h3>Welcome {user.name}</h3>
            <p>{user.email}</p>
          </div>
        )}

        
        <div style={styles.stats}>

          <div style={styles.card}>
            <h3>Subjects</h3>
            <p>{studyList.length}</p>
          </div>

          <div style={styles.card}>
            <h3>Total Hours</h3>
            <p>{totalHours}</p>
          </div>

          <div style={styles.card}>
            <h3> Streak</h3>
            <p>{streak} Days</p>
          </div>

        </div>

        
        <div style={styles.form}>

          <input
            style={styles.input}
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />

          <input
            style={styles.input}
            type="number"
            placeholder="Hours"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
          />

          <button style={styles.addBtn} onClick={addStudy}>
            Add Study
          </button>

        </div>

        
        <div style={styles.records}>

          {studyList.map((item, index) => (
            <div key={index} style={styles.record}>

              <span>{item.subject} - {item.hours} hrs</span>

              <button
                style={styles.delete}
                onClick={() => deleteRecord(index)}
              >
                Delete
              </button>

            </div>
          ))}

        </div>

        
        <div style={styles.section}>
          <h3>🏆 Achievements</h3>

          {badges.length === 0
            ? <p>No badges yet</p>
            : badges.map((b, i) => <p key={i}>{b}</p>)
          }
        </div>

        
        <StudyTimer />

        
        <StudyCalendar />

        
      <WeeklyGraph studyList={studyList} />

        <button style={styles.logout} onClick={logout}>
          Logout
        </button>

      </div>

    </div>
  );
}



const styles = {

  container: {
    minHeight: "100vh",
    padding: "20px"
  },

  dashboard: {
    maxWidth: "1200px",
    margin: "auto",
    background: "white",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px"
  },

  darkBtn: {
    padding: "8px 15px",
    background: "#111827",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },

  userCard: {
    background: "#f1f5f9",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "20px"
  },

  stats: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap"
  },

  card: {
    flex: 1,
    background: "#6366f1",
    color: "white",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center"
  },

  form: {
    display: "flex",
    gap: "10px",
    marginTop: "20px",
    flexWrap: "wrap"
  },

  input: {
    flex: 1,
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "6px"
  },

  addBtn: {
    background: "#22c55e",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "6px",
    cursor: "pointer"
  },

  records: {
    marginTop: "20px"
  },

  record: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px",
    borderBottom: "1px solid #eee"
  },

  delete: {
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "5px 10px",
    borderRadius: "6px",
    cursor: "pointer"
  },

  section: {
    marginTop: "20px",
    padding: "20px",
    background: "#f8fafc",
    borderRadius: "8px"
  },

  logout: {
    marginTop: "30px",
    width: "100%",
    padding: "12px",
    background: "#111827",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  }

};