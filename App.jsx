import React, { useEffect, useState } from 'react'
const API = import.meta.env.VITE_API_BASE || 'http://localhost:8080'
export default function App(){
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(false)
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')

  const load = async () => {
    setLoading(true)
    const r = await fetch(API + '/api/tickets')
    const d = await r.json()
    setTickets(d); setLoading(false)
  }
  useEffect(()=>{ load() }, [])

  const createTicket = async (e)=>{
    e.preventDefault()
    await fetch(API + '/api/tickets', { method:'POST', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify({ title, description: desc }) })
    setTitle(''); setDesc(''); await load()
  }

  return <div style={{maxWidth:720, margin:'40px auto', fontFamily:'system-ui, Arial'}}>
    <h1>Wexa Helpdesk</h1>
    <form onSubmit={createTicket} style={{display:'grid', gap:8}}>
      <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} required />
      <textarea placeholder="Describe your issue" value={desc} onChange={e=>setDesc(e.target.value)} required />
      <button>Create Ticket</button>
    </form>
    <hr/>
    {loading? <p>Loading…</p> :
      <ul>
        {tickets.map(t => <li key={t._id}><b>{t.title}</b> — <i>{t.status}</i></li>)}
      </ul>
    }
    <p style={{marginTop:32, fontSize:12, opacity:0.7}}>API base: {API}</p>
  </div>
}
