import { Users, Building2, BookOpen, ClipboardCheck, TrendingUp, ArrowUpRight } from "lucide-react";

export default function Dashboard({ students, departments, courses, attendance, marks, setPage }) {
  const present=attendance.filter(a=>a.status==="Present").length;
  const average=marks.length ? Math.round(marks.reduce((sum,m)=>sum+Number(m.score),0)/marks.length) : 0;
  const stats=[
    ["Total students",students.length,Users,"blue"],["Departments",departments.length,Building2,"purple"],["Courses",courses.length,BookOpen,"orange"],["Attendance entries",attendance.length,ClipboardCheck,"green"]
  ];
  return <section className="page-content"><div className="page-heading"><div><h1>Dashboard</h1><p>Welcome back. Here is your institution's overview.</p></div><span className="today">{new Date().toLocaleDateString(undefined,{weekday:"long",year:"numeric",month:"long",day:"numeric"})}</span></div>
    <div className="stats-grid">{stats.map(([label,value,Icon,color])=><div className="stat-card" key={label}><div className={`stat-icon ${color}`}><Icon size={21}/></div><div><span>{label}</span><strong>{value}</strong></div><ArrowUpRight className="stat-arrow" size={18}/></div>)}</div>
    <div className="dashboard-grid"><div className="panel overview-panel"><div className="panel-title"><div><h2>Academic overview</h2><p>Current stored records</p></div></div><div className="overview-items"><div><span>Active students</span><strong>{students.filter(s=>s.status==="Active").length}</strong></div><div><span>Average mark</span><strong>{average}%</strong></div><div><span>Present attendance records</span><strong>{present}</strong></div></div></div>
    <div className="panel quick-panel"><h2>Quick actions</h2><p>Go directly to a management area.</p><button onClick={()=>setPage("Students")}> <Users size={17}/> Manage students</button><button onClick={()=>setPage("Courses")}><BookOpen size={17}/> Manage courses</button><button onClick={()=>setPage("Attendance")}><ClipboardCheck size={17}/> Take attendance</button></div></div>
    <div className="panel recent-panel"><div className="panel-title"><div><h2>Recently added students</h2><p>Latest student records</p></div><button className="text-btn" onClick={()=>setPage("Students")}>View all</button></div><div className="table-wrap"><table><thead><tr><th>Student</th><th>Student ID</th><th>Department</th><th>Year</th><th>Status</th></tr></thead><tbody>{students.slice(-5).reverse().map(s=><tr key={s.id}><td>{s.name}</td><td>{s.studentId}</td><td>{s.department}</td><td>{s.year}</td><td><span className={`status ${s.status==="Active"?"success":"neutral"}`}>{s.status}</span></td></tr>)}{!students.length&&<tr><td colSpan="5" className="empty">No students yet.</td></tr>}</tbody></table></div></div>
  </section>;
}