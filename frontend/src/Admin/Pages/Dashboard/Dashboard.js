import { useEffect } from "react";
import "./Dashboard.css";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";


import { useAdminUsers } from "../../Context/AdminUsersContext";
import { useAdminVendors } from "../../Context/AdminVendorsContext";
import { useAdminServices } from "../../Context/AdminServicesContext";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const Dashboard = () => {
  const { users, fetchUsers } = useAdminUsers();
  const { vendors, fetchVendors } = useAdminVendors();
  const { services, fetchServices } = useAdminServices();

  useEffect(() => {
    if (!users.length) fetchUsers();
    if (!vendors.length) fetchVendors();
    if (!services.length) fetchServices();
  }, []);

  const totalUsers = users.length;
  const totalVendors = vendors.length;
  const totalServices = services.length;

  const pendingVendors = vendors.filter((v) => v.status === "Panding").length;


  const getMonthlyCounts = (data) => {
    const months = new Array(12).fill(0);

    data.forEach((item) => {
      if (!item.createdAt) return;
      const month = new Date(item.createdAt).getMonth();
      months[month]++;
    });

    return months;
  };


  const usersMonthly = getMonthlyCounts(users);
  const vendorsMonthly = getMonthlyCounts(vendors);

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h2>Dashboard Overview</h2>
        <p>Monitor users, vendors and leads performance in one place.</p>
      </div>

      <div className="dashboard-grid top-row">
        <div className="dash-card">
          <h4>
            <i className="fa-solid fa-users"></i> Total Users
          </h4>
          <p>{totalUsers}</p>
          <span className="card-line">All registered users</span>
        </div>

        <div className="dash-card">
          <h4>
            <i className="fa-solid fa-user-tie"></i> Total Vendors
          </h4>
          <p>{totalVendors}</p>
          <span className="card-line">Active vendor accounts</span>
        </div>

        <div className="dash-card">
          <h4>
            <i className="fa-solid fa-money-bill-trend-up"></i> Total Services
          </h4>
          <p>{totalServices}</p>
          <span className="card-line">All services offer by vendors</span>
        </div>

        <div className="dash-card">
          <h4>
            <i className="fa-solid fa-hourglass-half"></i> Pending Vendors
          </h4>
          <p>{pendingVendors}</p>
          <span className="card-line">Waiting for approval</span>
        </div>
      </div>

      <div className="chart-card">
        <h3>
          <i className="fa-solid fa-arrow-trend-up"></i> Monthly Growth
        </h3>

        <div className="chart-wrapper">
          <Bar
            data={{
              labels: [
                "Jan",
                "Feb",
                "Mar",
                "Apr",
                "May",
                "Jun",
                "Jul",
                "Aug",
                "Sep",
                "Oct",
                "Nov",
                "Dec",
              ],
              datasets: [
                {
                  label: "Users",
                  data: usersMonthly,
                  backgroundColor: "#0d6efd",
                  borderRadius: 6,
                },
                {
                  label: "Vendors",
                  data: vendorsMonthly,
                  backgroundColor: "#4dabf7",
                  borderRadius: 6,
                },
              ],
            }}
            options={{
              responsive: true,
              plugins: { legend: { position: "top" } },
              scales: { y: { beginAtZero: true } },
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
