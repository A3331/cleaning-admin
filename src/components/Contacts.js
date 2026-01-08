// src/components/Contacts.jsx
import { useState, useEffect } from "react"
import Layout from "./Layout"
import axios from "axios"

const Contacts = () => {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchContacts()
  }, [])

  const fetchContacts = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/contact")
      setContacts(response.data)
    } catch (error) {
      console.error("Error fetching contacts:", error)
    } finally {
      setLoading(false)
    }
  }

  const deleteContact = async (id) => {
    if (window.confirm("Are you sure you want to delete this contact?")) {
      try {
        await axios.delete(`http://localhost:5000/api/contact/${id}`)
        setContacts(contacts.filter((c) => c._id !== id))
      } catch (error) {
        console.error("Error deleting contact:", error)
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
      <Layout title="Contacts">
        <div className="loading">
          <div className="spinner"></div>
          Loading contacts...
        </div>
      </Layout>
    )
  }

  return (
    <Layout title="Contact Management">
      <div className="table-container">
        <div className="table-header">
          <h3 className="table-title">All Contacts ({contacts.length})</h3>
        </div>

        {contacts.length === 0 ? (
          <div style={{ padding: "2rem", textAlign: "center", color: "#64748b" }}>No contacts found.</div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Message</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((contact) => (
                <tr key={contact._id}>
                  <td style={{ fontWeight: "600" }}>{contact.name}</td>
                  <td>{contact.email}</td>
                  <td>{contact.phone || "N/A"}</td>
                  <td>
                    <div
                      style={{
                        maxWidth: "300px",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {contact.message}
                    </div>
                  </td>
                  <td>{formatDate(contact.createdAt)}</td>
                  <td>
                    <button
                      onClick={() => deleteContact(contact._id)}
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

export default Contacts