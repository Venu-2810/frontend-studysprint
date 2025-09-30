export default function TaskList({ items, onToggle, onDelete }) {
 if (!items?.length) return <p>No tasks yet. Add one! ✨</p>;
 return (
 <ul style={{ listStyle: "none", padding: 0 }}>
 {items.map(t => (
 <li key={t._id} style={{ display: "grid", gridTemplateColumns:
"auto 1fr auto", gap: 8, alignItems: "center", padding: 8, borderBottom:
"1px solid #eee" }}>
    <select value={t.status} onChange={e => onToggle(t._id,
e.target.value)}>
 <option value="todo">todo</option>
 <option value="doing">doing</option>
 <option value="done">done</option>
 </select>
 <div>
 <div><strong>{t.title}</strong></div>
 <small>{t.tags?.join(", ")}{t.dueDate ? ` • due ${new
Date(t.dueDate).toLocaleDateString()}` : ""}</small>
 </div>
 <button onClick={() => onDelete(t._id)}>🗑️</button>
 </li>
 ))}
 </ul>
 );
}
