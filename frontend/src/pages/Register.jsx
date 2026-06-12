import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const register = async () => {
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        name, mobile, email, password,
      });
      alert(res.data.message || "Registration Successful");
      window.location.href = "/";
    } catch (err) {
      alert(err.response?.data?.message || "Registration Failed");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 16px",
    marginBottom: "16px",
    borderRadius: "8px",
    border: "1px solid #334155",
    background: "#0f172a",
    color: "white",
    fontSize: "16px",
    outline: "none",
    transition: "border 0.3s ease",
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "'Inter', sans-serif"
    }}>
      <div style={{
        width: "100%",
        maxWidth: "400px",
        padding: "40px",
        background: "rgba(30, 41, 59, 0.7)",
        backdropFilter: "blur(10px)",
        borderRadius: "20px",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
        textAlign: "center"
      }}>
        <h1 style={{ color: "#f8fafc", marginBottom: "8px" }}>Create Account</h1>
        <p style={{ color: "#94a3b8", marginBottom: "32px" }}>Join us to get started</p>

        <input placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />
        <input placeholder="Mobile Number" value={mobile} onChange={(e) => setMobile(e.target.value)} style={inputStyle} />
        <input placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={inputStyle} />

        <button 
          onClick={register} 
          disabled={loading}
          style={{
            width: "100%",
            padding: "12px",
            background: "#3b82f6",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "600",
            cursor: loading ? "not-allowed" : "pointer",
            marginTop: "10px",
            transition: "background 0.3s ease"
          }}
        >
          {loading ? "Creating..." : "Register Now"}
        </button>

        <div style={{ marginTop: "24px" }}>
          <a href="/" style={{ color: "#94a3b8", textDecoration: "none", fontSize: "14px" }}>
            Already have an account? <span style={{ color: "#3b82f6" }}>Login</span>
          </a>
        </div>
      </div>
    </div>
  );
}