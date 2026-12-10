import { useMemo, useState } from "react";
import { Plus, Search, Pencil, Trash2, X } from "lucide-react";

export default function EntityManager({ title, description, rows, fields, onSave, onDelete, searchKeys = [] }) {
  const empty = Object.fromEntries(fields.map(f => [f.name, ""]));
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const filtered = useMemo(() => rows.filter(row => searchKeys.some(key => String(row[key] ?? "").toLowerCase().includes(query.toLowerCase()))), [rows, query, searchKeys]);
  function start(row = null) { setEditing(row || {}); setForm(row ? Object.fromEntries(fields.map(f => [f.name, row[f.name] ?? ""])) : empty); }
  function submit(e) { e.preventDefault(); onSave(editing?.id, form); setEditing(null); setForm(empty); }
  return <section className="page-content">
    <div className="page-heading"><div><h1>{title}</h1><p>{description}</p></div><button className="primary" onClick={()=>start()}><Plus size={17}/> Add {title.slice(0,-1)}</button></div>
    <div className="panel">
      <div className="table-toolbar"><div className="search-box"><Search size={17}/><input placeholder={`Search ${title.toLowerCase()}...`} value={query} onChange={e=>setQuery(e.target.value)}/></div><span className="muted">{filtered.length} records</span></div>
      <div className="table-wrap"><table><thead><tr>{fields.map(f=><th key={f.name}>{f.label}</th>)}<th className="actions-col">Actions</th></tr></thead>
        <tbody>{filtered.length ? filtered.map(row=><tr key={row.id}>{fields.map(f=><td key={f.name}>{row[f.name] || <span className="muted">—</span>}</td>)}<td><div className="actions"><button className="icon-btn" title="Edit" onClick={()=>start(row)}><Pencil size={16}/></button><button className="icon-btn danger" title="Delete" onClick={()=>onDelete(row.id)}><Trash2 size={16}/></button></div></td></tr>) : <tr><td colSpan={fields.length+1} className="empty">No records found. Add your first record.</td></tr>}</tbody>
      </table></div>
    </div>
    {editing !== null && <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&setEditing(null)}><form className="modal" onSubmit={submit}>
      <div className="modal-head"><h2>{editing?.id ? "Edit" : "Add"} {title.slice(0,-1)}</h2><button type="button" className="icon-btn" onClick={()=>setEditing(null)}><X size={19}/></button></div>
      <div className="form-grid">{fields.map(f=><label key={f.name} className={f.type==="textarea"?"span-2":""}>{f.label}{f.type==="select" ? <select required={f.required!==false} value={form[f.name]} onChange={e=>setForm({...form,[f.name]:e.target.value})}><option value="">Select {f.label}</option>{f.options.map(o=><option key={o} value={o}>{o}</option>)}</select> : f.type==="textarea" ? <textarea rows="3" value={form[f.name]} onChange={e=>setForm({...form,[f.name]:e.target.value})}/> : <input type={f.type||"text"} required={f.required!==false} min={f.min} max={f.max} value={form[f.name]} onChange={e=>setForm({...form,[f.name]:e.target.value})}/>}</label>)}</div>
      <div className="modal-actions"><button type="button" className="secondary" onClick={()=>setEditing(null)}>Cancel</button><button className="primary">Save record</button></div>
    </form></div>}
  </section>;
}