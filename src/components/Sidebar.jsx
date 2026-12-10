import { LayoutDashboard, Users, Building2, BookOpen, ClipboardCheck, GraduationCap, BarChart3, LogOut } from "lucide-react";

const links = [
  ["Dashboard", LayoutDashboard], ["Students", Users], ["Departments", Building2],
  ["Courses", BookOpen], ["Attendance", ClipboardCheck], ["Marks", GraduationCap], ["Reports", BarChart3]
];

export default function Sidebar({ page, setPage, onLogout, user }) {
  return <aside className="sidebar">
    <div className="brand"><div className="brand-mark">S</div><div><strong>Campus</strong><small>Management Portal</small></div></div>
    <div className="nav-label">MAIN MENU</div>
    <nav>{links.map(([label, Icon]) => <button key={label} className={`nav-link ${page === label ? "active" : ""}`} onClick={() => setPage(label)}><Icon size={18}/><span>{label}</span></button>)}</nav>
    <div className="sidebar-bottom">
      <div className="user-mini"><div className="avatar">{user.username.slice(0,1).toUpperCase()}</div><div><strong>{user.username}</strong><small>Administrator</small></div></div>
      <button className="nav-link logout" onClick={onLogout}><LogOut size={18}/> Sign out</button>
    </div>
  </aside>;
}