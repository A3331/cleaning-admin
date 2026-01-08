// src/components/Dashboard.jsx
import { useState, useEffect } from "react"
import Layout from "./Layout"
import axios from "axios"

const Dashboard = () => {
  const [stats, setStats] = useState({
    bookings: 0,
    messages: 0,
    revenue: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const [bookingsRes, messagesRes, revenueRes] = await Promise.all([
        axios.get("http://localhost:5000/api/admin/bookings/count"),
        axios.get("http://localhost:5000/api/admin/messages/count"),
        axios.get("http://localhost:5000/api/admin/revenue"),
      ])

      setStats({
        bookings: bookingsRes.data.count,
        messages: messagesRes.data.count,
        revenue: revenueRes.data.amount,
      })
    } catch (error) {
      console.error("Error fetching stats:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <Layout title="Dashboard">
        <div className="loading">
          <div className="spinner"></div>
          Loading dashboard...
        </div>
      </Layout>
    )
  }

  return (
    <Layout title="Dashboard">
      <div className="stats-grid">
        <div className="stat-card bookings">
          <div className="stat-value">{stats.bookings}</div>
          <div className="stat-label">Total Bookings</div>
        </div>

        <div className="stat-card messages">
          <div className="stat-value">{stats.messages}</div>
          <div className="stat-label">Total Messages</div>
        </div>

        <div className="stat-card revenue">
          <div className="stat-value">${stats.revenue}</div>
          <div className="stat-label">Total Revenue</div>
        </div>
      </div>

      <div className="table-container" style={{ marginTop: "2rem" }}>
        <div className="table-header">
          <h3 className="table-title">Recent Activity</h3>
        </div>
        <p style={{ padding: "1rem 2rem", color: "#64748b" }}>Add charts or recent bookings list here for better insights.</p>
      </div>
    </Layout>
  )
}

export default Dashboard