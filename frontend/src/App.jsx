import { useEffect, useMemo, useState } from 'react'
import { Activity, CheckCircle2, Circle, ClipboardList, Clock3, LayoutDashboard, Plus, Search, Trash2, X, CalendarDays, ListTodo } from 'lucide-react'

const API = '/api/tasks'
const emptyForm = { title: '', description: '', status: 'Pending', priority: 'Medium', due_date: '' }

export default function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('All Tasks')
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)

  async function loadTasks() {
    try {
      setError('')
      const response = await fetch(API)
      if (!response.ok) throw new Error('Could not load tasks')
      setTasks(await response.json())
    } catch (e) { setError(`${e.message}. Check that the application containers are running.`) }
    finally { setLoading(false) }
  }
  useEffect(() => { loadTasks() }, [])

  const counts = useMemo(() => ({
    total: tasks.length,
    pending: tasks.filter(t => t.status === 'Pending').length,
    progress: tasks.filter(t => t.status === 'In Progress').length,
    completed: tasks.filter(t => t.status === 'Completed').length
  }), [tasks])

  const visible = tasks.filter(t => {
    const matchesFilter = filter === 'All Tasks' || t.status === filter
    const q = search.toLowerCase()
    return matchesFilter && `${t.title} ${t.description}`.toLowerCase().includes(q)
  })

  async function addTask(e) {
    e.preventDefault()
    if (!form.title.trim()) return
    setSaving(true)
    try {
      const response = await fetch(API, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(form) })
      if (!response.ok) throw new Error('Unable to create task')
      setForm(emptyForm); setShowForm(false); await loadTasks()
    } catch (e) { setError(e.message) }
    finally { setSaving(false) }
  }
  async function changeStatus(task) {
    const next = task.status === 'Pending' ? 'In Progress' : task.status === 'In Progress' ? 'Completed' : 'Pending'
    const response = await fetch(`${API}/${task.id}`, { method:'PATCH', headers:{'Content-Type':'application/json'}, body:JSON.stringify({status:next}) })
    if (response.ok) loadTasks()
  }
  async function deleteTask(id) {
    if (!window.confirm('Delete this task?')) return
    const response = await fetch(`${API}/${id}`, { method:'DELETE' })
    if (response.ok) loadTasks()
  }

  return <div className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-icon"><ClipboardList size={22}/></div><span>TaskFlow</span></div>
      <div className="side-label">WORKSPACE</div>
      <button className="nav active"><LayoutDashboard size={18}/> Dashboard</button>
      <button className="nav" onClick={() => setFilter('All Tasks')}><ListTodo size={18}/> All tasks</button>
      <div className="side-label second">TASK STATUS</div>
      {['Pending','In Progress','Completed'].map((s,i)=><button className="nav" key={s} onClick={()=>setFilter(s)}>{i===0?<Circle size={17}/>:i===1?<Clock3 size={17}/>:<CheckCircle2 size={17}/>} {s}</button>)}
      <div className="sidebar-bottom"><div className="avatar">SK</div><div><strong>Workspace</strong><small>Personal account</small></div></div>
    </aside>
    <main className="main">
      <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <b>Dashboard</b></div><div className="top-right"><span className="live-dot"></span> All systems operational <div className="avatar small">SK</div></div></header>
      <section className="content">
        <div className="heading-row"><div><div className="eyebrow">OVERVIEW</div><h1>Good day! <span>👋</span></h1><p className="subheading">Here's what's happening with your tasks today.</p></div><button className="primary" onClick={()=>setShowForm(true)}><Plus size={18}/> Add new task</button></div>
        <div className="stats">
          <Stat title="Total tasks" value={counts.total} icon={<ClipboardList/>} tone="blue" note="All your tasks"/>
          <Stat title="In progress" value={counts.progress} icon={<Activity/>} tone="purple" note="Currently working on"/>
          <Stat title="Pending" value={counts.pending} icon={<Clock3/>} tone="orange" note="Waiting to be started"/>
          <Stat title="Completed" value={counts.completed} icon={<CheckCircle2/>} tone="green" note="Successfully finished"/>
        </div>
        <section className="panel">
          <div className="panel-head"><div><h2>My tasks</h2><p>Manage and track your work in one place.</p></div><div className="search"><Search size={17}/><input placeholder="Search tasks..." value={search} onChange={e=>setSearch(e.target.value)}/></div></div>
          <div className="tabs">{['All Tasks','Pending','In Progress','Completed'].map(t=><button key={t} className={filter===t?'tab selected':'tab'} onClick={()=>setFilter(t)}>{t}{t==='All Tasks'&&<span className="tab-count">{counts.total}</span>}</button>)}</div>
          {error&&<div className="error">{error}<button onClick={loadTasks}>Retry</button></div>}
          {loading?<div className="empty">Loading your tasks...</div>:visible.length===0?<div className="empty"><div className="empty-icon"><ClipboardList size={25}/></div><b>No tasks found</b><span>Create a task to get started.</span><button className="primary compact" onClick={()=>setShowForm(true)}><Plus size={16}/> Add task</button></div>:
          <div className="task-list">{visible.map(t=><article className="task" key={t.id}><button className={`check ${t.status==='Completed'?'done':''}`} title="Move task to next status" onClick={()=>changeStatus(t)}>{t.status==='Completed'?<CheckCircle2 size={20}/>:<Circle size={20}/>}</button><div className="task-info"><strong className={t.status==='Completed'?'strike':''}>{t.title}</strong><p>{t.description||'No description provided.'}</p><div className="task-meta">{t.due_date&&<span><CalendarDays size={13}/> {t.due_date}</span>}<span className={`priority ${t.priority.toLowerCase()}`}>{t.priority} priority</span></div></div><span className={`status ${t.status.toLowerCase().replace(' ','-')}`}>{t.status}</span><button className="delete" title="Delete task" onClick={()=>deleteTask(t.id)}><Trash2 size={17}/></button></article>)}</div>}
        </section>
        <footer>TaskFlow <span>•</span> A learning project powered by React, Flask & PostgreSQL</footer>
      </section>
    </main>
    {showForm&&<div className="modal-backdrop" onClick={()=>setShowForm(false)}><div className="modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><div><h2>Create a task</h2><p>Add a new item to your workspace.</p></div><button className="close" onClick={()=>setShowForm(false)}><X/></button></div><form onSubmit={addTask}><label>Task title *</label><input required maxLength="160" placeholder="e.g. Prepare deployment plan" value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/><label>Description</label><textarea rows="3" placeholder="Add some details..." value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/><div className="form-grid"><div><label>Priority</label><select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}><option>Low</option><option>Medium</option><option>High</option></select></div><div><label>Due date</label><input type="date" value={form.due_date} onChange={e=>setForm({...form,due_date:e.target.value})}/></div></div><div className="modal-actions"><button type="button" className="secondary" onClick={()=>setShowForm(false)}>Cancel</button><button className="primary" disabled={saving}>{saving?'Saving...':<><Plus size={17}/> Create task</>}</button></div></form></div></div>}
  </div>
}

function Stat({title,value,icon,tone,note}) { return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div className="stat-title">{title}</div><div className="stat-value">{value}</div><div className="stat-note">{note}</div></div> }