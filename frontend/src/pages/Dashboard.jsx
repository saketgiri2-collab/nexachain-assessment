import { useEffect, useState } from "react";
import axios from "axios";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

export default function Dashboard() {
  const [dashboard, setDashboard] = useState({});
  const [investments, setInvestments] = useState([]);
  const [referrals, setReferrals] = useState([]);
  const [amount, setAmount] = useState("");

  const token = localStorage.getItem("token");

  // Premium UI Design Tokens
  const cardStyle = {
    background: "rgba(255, 255, 255, 0.03)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "24px",
    padding: "30px",
    minWidth: "240px",
    textAlign: "center",
    boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3)",
    transition: "transform 0.3s ease, background 0.3s ease",
  };

  const navBtnStyle = {
    padding: "10px 20px",
    borderRadius: "14px",
    cursor: "pointer",
    background: "rgba(255, 255, 255, 0.05)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    color: "white",
    fontWeight: "600",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    transition: "all 0.3s ease",
  };

  const loadData = async () => {
    try {
      const config = { headers: { Authorization: token } };
      const [dRes, iRes, rRes] = await Promise.all([
        axios.get("http://localhost:5000/api/dashboard", config),
        axios.get("http://localhost:5000/api/investments/my", config),
        axios.get("http://localhost:5000/api/referrals/direct", config),
      ]);
      setDashboard(dRes.data);
      setInvestments(iRes.data);
      setReferrals(rRes.data);
    } catch (err) { console.log(err); }
  };

  useEffect(() => { loadData(); }, []);

  const addInvestment = async () => {
    if (!amount || Number(amount) <= 0) return alert("Enter Valid Amount");
    try {
      await axios.post(
        "http://localhost:5000/api/investments/create",
        { amount: Number(amount), plan: "Basic Plan", dailyROI: 2 },
        { headers: { Authorization: token } }
      );
      alert("Investment Added Successfully");
      setAmount("");
      loadData();
    } catch (err) {
      console.log(err);
      alert("Investment Add Failed");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  const totalInvestment = investments.reduce((sum, item) => sum + Number(item.amount || 0), 0) || 0;
  const estimatedROI = Math.floor(totalInvestment * 0.02);
  
  // Chart Data
  const chartData = [
    { name: "Investment", amount: totalInvestment },
    { name: "ROI", amount: dashboard.totalROI || estimatedROI },
  ];

  const roiHistory = [
    { date: "12-06-2026", investment: totalInvestment, roi: estimatedROI },
    { date: "13-06-2026", investment: totalInvestment, roi: estimatedROI },
  ];

  const referralIncomeHistory = [
    { user: "Test User", income: 500 },
    { user: "User 2", income: 1000 },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      padding: "40px",
      color: "white",
      background: "radial-gradient(circle at top right, #1e1b4b, #0f172a, #020617)",
      fontFamily: "'Inter', sans-serif"
    }}>
      {/* Top Right Navigation */}
      <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px", marginBottom: "50px" }}>
        <button onClick={() => alert(`Wallet: ₹${dashboard.walletBalance || 0}\nROI: ₹${dashboard.totalROI || 0}\nReferrals: ${referrals.length}`)} style={navBtnStyle}>👤 Profile</button>
        <button onClick={() => { navigator.clipboard.writeText(dashboard.referralCode || "NO-CODE"); alert("Referral Code Copied"); }} 
                style={{ ...navBtnStyle, background: "#06b6d4", border: "none" }}>🔗 Copy Referral</button>
        <button onClick={logout} style={{ ...navBtnStyle, background: "#ef4444", border: "none" }}>🚪 Logout</button>
      </div>

      <h1 style={{ textAlign: "center", fontSize: "3.5rem", marginBottom: "60px", fontWeight: "800", letterSpacing: "-1px" }}>
        Nexa<span style={{ color: "#06b6d4" }}>Chain</span> Dashboard
      </h1>

      {/* Stats Section */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "25px", justifyContent: "center", marginBottom: "60px" }}>
        {[
          { label: "Total Investments", val: totalInvestment, icon: "💰" },
          { label: "Total ROI", val: dashboard.totalROI || estimatedROI, icon: "📈" },
          { label: "Wallet Balance", val: dashboard.walletBalance || 0, icon: "🏦" },
          { label: "Level Income", val: dashboard.totalLevelIncome || 0, icon: "👥" }
        ].map((item, idx) => (
          <div key={idx} style={cardStyle} onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-5px)"} onMouseOut={(e) => e.currentTarget.style.transform = "translateY(0)"}>
            <div style={{ fontSize: "2.5rem", marginBottom: "15px" }}>{item.icon}</div>
            <h1 style={{ fontSize: "2rem", margin: "0" }}>₹{item.val}</h1>
            <p style={{ opacity: "0.6", marginTop: "5px" }}>{item.label}</p>
          </div>
        ))}
      </div>

      {/* Action Section */}
      <div style={{ textAlign: "center", background: "rgba(255,255,255,0.03)", padding: "40px", borderRadius: "30px", maxWidth: "600px", margin: "0 auto 60px" }}>
        <h2 style={{ marginBottom: "20px" }}>Add New Investment</h2>
        <input type="number" placeholder="Enter Amount (₹)" value={amount} onChange={(e) => setAmount(e.target.value)} 
               style={{ padding: "15px 20px", width: "60%", borderRadius: "15px", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.05)", color: "white", fontSize: "1rem" }} />
        <button onClick={addInvestment} style={{ padding: "15px 30px", borderRadius: "15px", marginLeft: "10px", background: "#06b6d4", border: "none", color: "white", fontWeight: "bold", cursor: "pointer" }}>Invest Now</button>
      </div>

      {/* Investment Analytics Chart */}
      <div
        style={{
          background: "rgba(255,255,255,0.05)",
          padding: "20px",
          borderRadius: "20px",
          marginBottom: "30px",
        }}
      >
        <h2>Investment Analytics</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="amount" fill="#06b6d4" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ROI History */}
      <div style={{ background: "rgba(255,255,255,0.05)", padding: "20px", borderRadius: "20px", marginBottom: "30px" }}>
        <h2>ROI History</h2>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "center" }}>
          <thead>
            <tr><th>Date</th><th>Investment</th><th>Daily ROI</th></tr>
          </thead>
          <tbody>
            {roiHistory.map((item, index) => (
              <tr key={index}><td>{item.date}</td><td>₹{item.investment}</td><td>₹{item.roi}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Referral Income History */}
      <div style={{ background: "rgba(255,255,255,0.05)", padding: "20px", borderRadius: "20px", marginBottom: "30px" }}>
        <h2>Referral Income History</h2>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "center" }}>
          <thead>
            <tr><th>Referral User</th><th>Income Earned</th></tr>
          </thead>
          <tbody>
            {referralIncomeHistory.map((item, index) => (
              <tr key={index}><td>{item.user}</td><td>₹{item.income}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
