import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (res.ok) {
        alert("Registration Successful");
        navigate("/login");
      } else {
        alert(data.message || "Error");
      }

    } catch (err) {
      console.log(err);
      alert("Server Error");
    }
  };

  return (
    <div style={styles.container}>

      <form style={styles.card} onSubmit={handleSubmit}>

        <h2 style={styles.title}>Create Account</h2>

        <p style={styles.subtitle}>
          Register to start tracking your studies
        </p>

        <input
          style={styles.input}
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
          required
        />

        <input
          style={styles.input}
          name="email"
          placeholder="Email Address"
          onChange={handleChange}
          required
        />

        <input
          style={styles.input}
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />

        <button style={styles.button}>
          Register
        </button>

        <p style={styles.loginText}>
          Already have an account?{" "}
          <Link to="/login" style={styles.link}>
            Login
          </Link>
        </p>

      </form>

    </div>
  );
}



const styles = {

  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg,#eef2ff,#c7d2fe)"
  },

  card: {
    width: "380px",
    background: "#ffffff",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },

  title: {
    margin: 0,
    fontSize: "28px",
    textAlign: "center",
    color: "#1f2937"
  },

  subtitle: {
    textAlign: "center",
    color: "#6b7280",
    fontSize: "14px"
  },

  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
    outline: "none"
  },

  button: {
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    background: "#6366f1",
    color: "white",
    fontSize: "15px",
    cursor: "pointer"
  },

  loginText: {
    textAlign: "center",
    fontSize: "14px",
    color: "#6b7280"
  },

  link: {
    color: "#4f46e5",
    textDecoration: "none",
    fontWeight: "bold"
  }

};