// src/components/Bookings.jsx
import { useState, useEffect } from "react"
import Layout from "./Layout"
import axios from "axios"

const Bookings = () => {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState("All")

  useEffect(() => {
    fetchBookings()
  }, [statusFilter])

  const fetchBookings = async () => {
    try {
      let url = "http://localhost:5000/api/bookings"
      if (statusFilter !== "All") {
        url += `?status=${statusFilter}`
      }
      const response = await axios.get(url)
      setBookings(response.data)
    } catch (error) {
      console.error("Error fetching bookings:", error)
    } finally {
      setLoading(false)
    }
  }

  const updateStatus = async (id, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/bookings/${id}/status`, { status: newStatus })
      setBookings(bookings.map(b => b._id === id ? { ...b, status: newStatus } : b))
    } catch (error) {
      console.error("Error updating status:", error)
    }
  }

  const deleteBooking = async (id) => {
    if (window.confirm("Are you sure you want to delete this booking?")) {
      try {
        await axios.delete(`http://localhost:5000/api/bookings/${id}`)
        setBookings(bookings.filter((b) => b._id !== id))
      } catch (error) {
        console.error("Error deleting booking:", error)
      }
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const statusOptions = ["All", "Pending", "Completed", "Cancelled"]

  if (loading) {
    return (
      <Layout title="Bookings">
        <div className="loading">
          <div className="spinner"></div>
          Loading bookings...
        </div>
      </Layout>
    )
  }

  return (
    <Layout title="Bookings Management">
      <div className="table-container">
        <div className="table-header">
          <h3 className="table-title">All Bookings ({bookings.length})</h3>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="form-input" style={{ width: "auto", padding: "0.5rem" }}>
            {statusOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
          </select>
        </div>

        {bookings.length === 0 ? (
          <div style={{ padding: "2rem", textAlign: "center", color: "#64748b" }}>No bookings found.</div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Service</th>
                <th>Date & Time</th>
                <th>Contact</th>
                <th>Status</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking._id}>
                  <td>
                    <div>
                      <div style={{ fontWeight: "600" }}>{booking.name}</div>
                      <div style={{ fontSize: "0.875rem", color: "#64748b" }}>{booking.address}</div>
                    </div>
                  </td>
                  <td>{booking.serviceType}</td>
                  <td>
                    <div>
                      <div>{formatDate(booking.date)}</div>
                      <div style={{ fontSize: "0.875rem", color: "#64748b" }}>{booking.time}</div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <div>{booking.phone}</div>
                      <div style={{ fontSize: "0.875rem", color: "#64748b" }}>{booking.email}</div>
                    </div>
                  </td>
                  <td>
                    <select
                      value={booking.status}
                      onChange={(e) => updateStatus(booking._id, e.target.value)}
                      className="form-input"
                      style={{ padding: "0.25rem", fontSize: "0.875rem" }}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td>{formatDate(booking.createdAt)}</td>
                  <td>
                    <button
                      onClick={() => deleteBooking(booking._id)}
                      className="btn btn-danger"
                      style={{ padding: "0.25rem 0.75rem", fontSize: "0.875rem" }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Layout>
  )
}

export default Bookings