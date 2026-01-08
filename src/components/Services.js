// src/components/Services.jsx
import { useState, useEffect } from "react"
import Layout from "./Layout"
import axios from "axios"

const Services = () => {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    icon: "",
    price: "", // Added for cleaning company
  })

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/services")
      setServices(response.data.services || [])
    } catch (error) {
      console.error("Error fetching services:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/services/${editingId}`, formData)
        setEditingId(null)
      } else {
        await axios.post("http://localhost:5000/api/services", formData)
      }
      setFormData({ title: "", description: "", icon: "", price: "" })
      setShowForm(false)
      fetchServices()
    } catch (error) {
      console.error("Error saving service:", error)
    }
  }

  const handleEdit = (service) => {
    setFormData({
      title: service.title,
      description: service.description,
      icon: service.icon,
      price: service.price || "",
    })
    setEditingId(service._id)
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this service?")) {
      try {
        await axios.delete(`http://localhost:5000/api/services/${id}`)
        fetchServices()
      } catch (error) {
        console.error("Error deleting service:", error)
      }
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  if (loading) {
    return (
      <Layout title="Services">
        <div className="loading">
          <div className="spinner"></div>
          Loading services...
        </div>
      </Layout>
    )
  }

  return (
    <Layout title="Services Management">
      <div className="table-container">
        <div className="table-header">
          <h3 className="table-title">All Services ({services.length})</h3>
          <button onClick={() => { setShowForm(!showForm); if (showForm) setEditingId(null); }} className="btn btn-primary">
            {showForm ? "Cancel" : "Add Service"}
          </button>
        </div>

        {showForm && (
          <div style={{ padding: "2rem", borderBottom: "1px solid #e2e8f0" }}>
            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gap: "1rem", maxWidth: "500px" }}>
                <div className="form-group">
                  <label className="form-label">Service Title</label>
                  <input
                    type="text"
                    name="title"
                    className="form-input"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea
                    name="description"
                    className="form-input"
                    rows="3"
                    value={formData.description}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Price</label>
                  <input
                    type="number"
                    name="price"
                    className="form-input"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="e.g., 99.99"
                    step="0.01"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Icon (optional)</label>
                  <input
                    type="text"
                    name="icon"
                    className="form-input"
                    value={formData.icon}
                    onChange={handleChange}
                    placeholder="e.g., 🔧 or URL to icon"
                  />
                </div>

                <button type="submit" className="btn btn-primary">
                  {editingId ? "Update Service" : "Add Service"}
                </button>
              </div>
            </form>
          </div>
        )}

        {services.length === 0 ? (
          <div style={{ padding: "2rem", textAlign: "center", color: "#64748b" }}>
            No services found. Add your first service above!
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Icon</th>
                <th>Title</th>
                <th>Description</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {services.map((service) => (
                <tr key={service._id}>
                  <td style={{ fontSize: "1.5rem" }}>{service.icon || "🛠️"}</td>
                  <td style={{ fontWeight: "600" }}>{service.title}</td>
                  <td>{service.description}</td>
                  <td>${service.price || "N/A"}</td>
                  <td>
                    <button
                      onClick={() => handleEdit(service)}
                      className="btn btn-secondary"
                      style={{ padding: "0.25rem 0.75rem", fontSize: "0.875rem", marginRight: "0.5rem" }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(service._id)}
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

export default Services