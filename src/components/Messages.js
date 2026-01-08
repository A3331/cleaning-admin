// src/components/Messages.jsx
import { useState, useEffect } from "react"
import Layout from "./Layout"
import axios from "axios"

const Messages = () => {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMessages()
  }, [])

  const fetchMessages = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/messages")
      setMessages(response.data)
    } catch (error) {
      console.error("Error fetching messages:", error)
    } finally {
      setLoading(false)
    }
  }

  const deleteMessage = async (id) => {
    if (window.confirm("Are you sure you want to delete this message?")) {
      try {
        await axios.delete(`http://localhost:5000/api/messages/${id}`)
        setMessages(messages.filter((msg) => msg._id !== id))
      } catch (error) {
        console.error("Error deleting message:", error)
      }
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  if (loading) {
    return (
      <Layout title="Messages">
        <div className="loading">
          <div className="spinner"></div>
          Loading messages...
        </div>
      </Layout>
    )
  }

  return (
    <Layout title="Messages Management">
      <div className="table-container">
        <div className="table-header">
          <h3 className="table-title">All Messages ({messages.length})</h3>
        </div>

        {messages.length === 0 ? (
          <div style={{ padding: "2rem", textAlign: "center", color: "#64748b" }}>No messages found.</div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Message</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {messages.map((message) => (
                <tr key={message._id}>
                  <td style={{ fontWeight: "600" }}>{message.name}</td>
                  <td>{message.email}</td>
                  <td>
                    <div
                      style={{
                        maxWidth: "300px",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {message.message}
                    </div>
                  </td>
                  <td>{formatDate(message.createdAt)}</td>
                  <td>
                    <button
                      onClick={() => deleteMessage(message._id)}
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

export default Messages