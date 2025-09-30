import { useState } from "react";
export default function TaskForm({ onCreate }) {
 const [title, setTitle] = useState("");
 const [dueDate, setDueDate] = useState("");
 const [tags, setTags] = useState(""); // comma-separated
 const submit = (e) => {
 e.preventDefault();
 onCreate({ title, dueDate: dueDate || null, tags: tags ?
tags.split(",").map(t=>t.trim()) : [] });
 setTitle(""); setDueDate(""); setTags("");
 };
 return (
 <form onSubmit={submit} style={{ display: "grid", gridTemplateColumns:
"1fr 160px 1fr auto", gap: 8 }}>
 <input value={title} onChange={e=>setTitle(e.target.value)}
placeholder="Task title" required />
 <input type="date" value={dueDate}
onChange={e=>setDueDate(e.target.value)} />
 <input value={tags} onChange={e=>setTags(e.target.value)}
placeholder="tags,comma,separated" />
 <button>Add</button>
 </form>
 );
}
