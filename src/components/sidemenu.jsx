import { useState } from "react";
import { Link } from "react-router-dom";
export default function SideMenu() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  function handleLogout(){
    localStorage.removeItem("token");
    window.location.href = "/"
  }


  return (
    <>
      {/* Hamburger Icon Trigger */}
      <button className="menu-trigger" onClick={toggleMenu}>
        {isOpen ? '✕' : '☰'}
      </button>

      {/* Side Navigation Bar */}
      <nav className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">My App</div>
        <ul className="sidebar-links">
          <li><Link to="/dashboard" onClick={toggleMenu}>Dashboard</Link></li>
          <li><Link to="/tasks" onClick={toggleMenu}>Tasks</Link></li>
        </ul>
          {/* Logout Button */}
  <button className="logout-btn" onClick={handleLogout}>
    Logout
  </button>
      </nav>

      {/* Background Overlay when menu is active */}
      {isOpen && <div className="overlay" onClick={toggleMenu} />}
    </>
  );
}
