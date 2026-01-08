// src/components/Layout.jsx
import { Link, useLocation } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

const Layout = ({ children, title }) => {
  const { logout } = useAuth()
  const location = useLocation()

  const navItems = [
    { path: "/", label: "Dashboard", icon: "📊" },
    { path: "/bookings", label: "Bookings", icon: "📅" },
    { path: "/messages", label: "Messages", icon: "💬" },
    { path: "/contacts", label: "Contacts", icon: "👥" },
    { path: "/services", label: "Services", icon: "🛠️" },
  ]

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2 className="sidebar-title">Admin Panel</h2>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${location.pathname === item.path ? "active" : ""}`}
            >
              <span style={{ marginRight: "0.5rem" }}>{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      <main className="main-content">
        <header className="header">
          <h1 className="header-title">{title}</h1>
          <button onClick={logout} className="logout-btn">
            Logout
          </button>
        </header>

        {children}
      </main>
    </div>
  )
}

export default Layout