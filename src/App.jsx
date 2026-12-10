import { useEffect, useState } from "react";
import { Bell, Search, Menu } from "lucide-react";
import Sidebar from "./components/Sidebar";
import Login from "./components/Login";
import EntityManager from "./components/EntityManager";
import Dashboard from "./components/Dashboard";
import Attendance from "./components/Attendance";
import Marks from "./components/Marks";
import Reports from "./components/Reports";
import { readData, writeData, makeId, seedData } from "./data/storage";

const DEPARTMENTS = ["Software Engineering","Computer Science","Information Technology","Information Systems","Electrical Engineering"];
const studentFields = [
  {name:"studentId",label:"Student ID"},{name:"name",label:"Full name"},{name:"email",label:"Email",type:"email"},
  {name:"phone",label:"Phone"},{name:"gender",label:"Gender",type:"select",options:["Male","Female","Other"]},
  {name:"department",label:"Department",type:"select",options:DEPARTMENTS},{name:"year",label:"Year",type:"select",options:["1","2","3","4","5"]},
  {name:"status",label:"Status",type:"select",options:["Active","Inactive"]}
];
const departmentFields=[{name:"name",label:"Department name"},{name:"code",label:"Department code"},{name:"head",label:"Department head"},{name:"description",label:"Description",type:"textarea",required:false}];
const courseFields=[{name:"code",label:"Course code"},{name:"name",label:"Course name"},{name:"department",label:"Department",type:"select",options:DEPARTMENTS},{name:"credit",label:"Credit hours",type:"number",min:"1",max:"10"},{name:"instructor",label:"Instructor"}];

export default function App() {
  const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem("sms_user"))}catch{return null}});
  const [page,setPage]=useState("Dashboard");
  const [sidebarOpen,setSidebarOpen]=useState(false);
  const [students,setStudents]=useState(()=>readData("students"));
  const [departments,setDepartments]=useState(()=>readData("departments"));
  const [courses,setCourses]=useState(()=>readData("courses"));
  const [attendance,setAttendance]=useState(()=>readData("attendance"));
  const [marks,setMarks]=useState(()=>readData("marks"));

  useEffect(()=>{seedData();setStudents(readData("students"));setDepartments(readData("departments"));setCourses(readData("courses"));setAttendance(readData("attendance"));setMarks(readData("marks"));},[]);
  useEffect(()=>writeData("students",students),[students]);
  useEffect(()=>writeData("departments",departments),[departments]);
  useEffect(()=>writeData("courses",courses),[courses]);
  useEffect(()=>writeData("attendance",attendance),[attendance]);
  useEffect(()=>writeData("marks",marks),[marks]);

  function save(setter,rows,id,data){setter(id?rows.map(r=>r.id===id?{...r,...data}:r):[...rows,{...data,id:makeId()}]);}
  function remove(setter,rows,id,label){if(window.confirm(`Delete this ${label}? This cannot be undone.`))setter(rows.filter(r=>r.id!==id));}
  function login(account){localStorage.setItem("sms_user",JSON.stringify(account));setUser(account);}
  function logout(){localStorage.removeItem("sms_user");setUser(null);setPage("Dashboard");}

  if(!user)return <Login onLogin={login}/>;
  const common={students,departments,courses,attendance,marks};
  let content;
  if(page==="Dashboard") content=<Dashboard {...common} setPage={setPage}/>;
  else if(page==="Students") content=<EntityManager title="Students" description="Create and maintain student profiles." rows={students} fields={studentFields} searchKeys={["studentId","name","email","department"]} onSave={(id,data)=>save(setStudents,students,id,data)} onDelete={id=>remove(setStudents,students,id,"student")}/>;
  else if(page==="Departments") content=<EntityManager title="Departments" description="Organize academic departments." rows={departments} fields={departmentFields} searchKeys={["name","code","head"]} onSave={(id,data)=>save(setDepartments,departments,id,data)} onDelete={id=>remove(setDepartments,departments,id,"department")}/>;
  else if(page==="Courses") content=<EntityManager title="Courses" description="Manage courses offered by departments." rows={courses} fields={courseFields} searchKeys={["code","name","department","instructor"]} onSave={(id,data)=>save(setCourses,courses,id,data)} onDelete={id=>remove(setCourses,courses,id,"course")}/>;
  else if(page==="Attendance") content=<Attendance students={students} records={attendance} setRecords={setAttendance}/>;
  else if(page==="Marks") content=<Marks students={students} courses={courses} marks={marks} setMarks={setMarks}/>;
  else if(page==="Reports") content=<Reports {...common}/>;

  return <div className="app-shell">
    <div className={`sidebar-wrap ${sidebarOpen?"open":""}`}><Sidebar page={page} setPage={p=>{setPage(p);setSidebarOpen(false)}} onLogout={logout} user={user}/></div>
    {sidebarOpen&&<div className="mobile-overlay" onClick={()=>setSidebarOpen(false)}/>}
    <main className="main-area"><header className="topbar"><button className="mobile-menu icon-btn" onClick={()=>setSidebarOpen(!sidebarOpen)}><Menu/></button><div className="breadcrumb">Pages <span>/</span> <strong>{page}</strong></div><div className="topbar-right"><div className="top-search"><Search size={16}/><input placeholder="Search records from each page"/></div><button className="notification icon-btn" title="Notifications"><Bell size={19}/></button><div className="top-user"><div className="avatar">A</div><span>Admin</span></div></div></header>
      {content}<footer className="footer">© {new Date().getFullYear()} Campus Management Portal <span>Student Management System</span></footer>
    </main>
  </div>;
}