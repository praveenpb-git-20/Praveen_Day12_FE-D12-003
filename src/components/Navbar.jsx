function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        FlowTrack 360
      </div>

      <ul className="nav-links">
        <li><a href="#">🏠 Dashboard</a></li>
        <li><a href="#">👨‍💼 Employees</a></li>
        <li><a href="#">📁 Projects</a></li>
        <li><a href="#">📋 Tasks</a></li>
        <li><a href="#">📅 Attendance</a></li>
        <li><a href="#">⚙️ Settings</a></li>
      </ul>

      <button className="profile-btn">
        Admin
      </button>

    </nav>
  );
}

export default Navbar;