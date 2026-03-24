import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {

  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/login", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if(res.ok){
        localStorage.setItem("token", data.token);
        localStorage.setItem("currentUser", JSON.stringify(data.user));

        navigate("/dashboard");
      } else {
        setError(data.message);
      }

    } catch {
      setError("Server error");
    }
  };

  return (
    <div style={styles.container}>

      <form style={styles.card} onSubmit={handleSubmit}>

        <h2 style={styles.title}>Welcome Back</h2>

        {error && <p style={styles.error}>{error}</p>}

        <input
          style={styles.input}
          type="email"
          placeholder="Email"
          onChange={(e)=>setEmail(e.target.value)}
          required
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          onChange={(e)=>setPassword(e.target.value)}
          required
        />

        <button style={styles.button}>Login</button>

        <p>
          No account? <Link to="/">Register</Link>
        </p>

      </form>

    </div>
  );
}



const styles = {
  container:{
    height:"100vh",
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    background:"#eef2ff"
  },
  card:{
    width:"350px",
    padding:"30px",
    background:"white",
    borderRadius:"10px",
    display:"flex",
    flexDirection:"column",
    gap:"15px"
  },
  title:{ textAlign:"center" },
  input:{ padding:"10px" },
  button:{
    padding:"10px",
    background:"#6366f1",
    color:"white",
    border:"none"
  },
  error:{ color:"red", textAlign:"center" }
};