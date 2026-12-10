import { useMemo, useState } from "react";
import { CalendarCheck, Save } from "lucide-react";

export default function Attendance({ students, records, setRecords }) {
  const [date, setDate] = useState(new Date().toISOString().slice(0,10));
  const [statuses, setStatuses] = useState({});
  const todays = useMemo(()=>records.filter(r=>r.date===date),[records,date]);
  function save() {
    const updated = records.filter(r=>r.date!==date);
    students.forEach(s=>updated.push({id:`${date}-${s.id}`,studentId:s.studentId,name:s.name,date,status:statuses[s.id] || todays.find(r=>r.studentId===s.studentId)?.status || "Present"}));
    setRecords(updated); alert("Attendance saved.");
  }
  return <section className="page-content"><div className="page-heading"><div><h1>Attendance</h1><p>Record and review daily student attendance.</p></div><label className="date-field">Attendance date<input type="date" value={date} onChange={e=>setDate(e.target.value)}/></label></div>
    <div className="panel"><div className="table-toolbar"><strong>{students.length} students</strong><button className="primary" onClick={save}><Save size={17}/> Save attendance</button></div><div className="table-wrap"><table><thead><tr><th>Student ID</th><th>Student name</th><th>Department</th><th>Attendance status</th></tr></thead><tbody>{students.map(s=><tr key={s.id}><td>{s.studentId}</td><td>{s.name}</td><td>{s.department}</td><td><select className="status-select" value={statuses[s.id] ?? todays.find(r=>r.studentId===s.studentId)?.status ?? "Present"} onChange={e=>setStatuses({...statuses,[s.id]:e.target.value})}><option>Present</option><option>Absent</option><option>Late</option><option>Excused</option></select></td></tr>)}</tbody></table></div></div>
  </section>;
}