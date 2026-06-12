import { useEffect,useState } from "react";
import axios from "axios";

export default function Dashboard(){

  const [dashboard,setDashboard] = useState({});
  const [investments,setInvestments] = useState([]);
  const [referrals,setReferrals] = useState([]);

  useEffect(()=>{

    const token = localStorage.getItem("token");

    axios.get(
      "http://localhost:5000/api/dashboard",
      {
        headers:{
          Authorization:token
        }
      }
    ).then(res=>setDashboard(res.data));

    axios.get(
      "http://localhost:5000/api/investments/my",
      {
        headers:{
          Authorization:token
        }
      }
    ).then(res=>setInvestments(res.data));

    axios.get(
      "http://localhost:5000/api/referrals/direct",
      {
        headers:{
          Authorization:token
        }
      }
    ).then(res=>setReferrals(res.data));

  },[]);

  return(

    <div>

      <h1>Dashboard</h1>

      <h3>Total Investments : {dashboard.totalInvestments}</h3>

      <h3>Total ROI : {dashboard.totalROI}</h3>

      <h3>Total Level Income : {dashboard.totalLevelIncome}</h3>

      <h3>Wallet Balance : {dashboard.walletBalance}</h3>

      <hr/>

      <h2>Investment History</h2>

      <table border="1">
        <tbody>
          {
            investments.map(item=>(
              <tr key={item._id}>
                <td>{item.amount}</td>
              </tr>
            ))
          }
        </tbody>
      </table>

      <hr/>

      <h2>Direct Referrals</h2>

      <table border="1">
        <tbody>
          {
            referrals.map(user=>(
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
              </tr>
            ))
          }
        </tbody>
      </table>

    </div>

  );
}