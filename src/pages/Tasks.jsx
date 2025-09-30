import { useEffect, useState } from "react";
import api from "../api";
import TaskForm from "../components/TaskForm.jsx";
import TaskList from "../components/TaskList.jsx";
export default function Tasks() {
 const [items, setItems] = useState([]);
 const [q, setQ] = useState("");
 async function load() {
 const { data } = await api.get(`/tasks`, { params: q ? { q } : {} });
 setItems(data);
 }
 useEffect(() => { load(); }, []);
 async function onCreate(task) {
 await api.post("/tasks", task);
 await load();
 }
 async function onToggle(id, status) {
 const old = items;
 setItems(items.map(x => x._id === id ? { ...x, status } : x)); //
optimistic
 try { await api.patch(`/tasks/${id}`, { status }); }
 catch (e) { setItems(old); }
 }
 async function onDelete(id) {
 const old = items; setItems(items.filter(x => x._id !== id));
 try { await api.delete(`/tasks/${id}`); }
 catch (e) { setItems(old); }
 }
 return (
 <div style={{ display: "grid", gap: 12 }}>
 <h2>My Tasks</h2>
 <div style={{ display: "flex", gap: 8 }}>
 <input placeholder="Search..." value={q}
onChange={e=>setQ(e.target.value)} />
 <button onClick={load}>Search</button>
 </div>
 <TaskForm onCreate={onCreate} />
 <TaskList items={items} onToggle={onToggle} onDelete={onDelete} />
 </div>
 );
}
