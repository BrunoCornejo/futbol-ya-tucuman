import { useState } from 'react'

export default function App() {
  const [partidos, setPartidos] = useState([])
  const [yoAnotado, setYoAnotado] = useState([])
  const [show, setShow] = useState(false)
  const [filtro, setFiltro] = useState('Todos')
  const [form, setForm] = useState({ cancha: '', direccion: '', tipo: 'F5', genero: 'Mixto', hora: '', wa: '', falta: '1' })

  const handleVoy = (id) => {
    const voy = yoAnotado.includes(id)
    if(voy){ setYoAnotado(yoAnotado.filter(x=>x!==id)); setPartidos(partidos.map(p=>p.id===id ? {...p, anotados: p.anotados-1} : p)) }
    else { setYoAnotado([...yoAnotado, id]); setPartidos(partidos.map(p=>p.id===id ? {...p, anotados: p.anotados+1} : p)) }
  }

  const publicar = () => {
    if(!form.cancha || !form.direccion || !form.hora || !form.wa) return
    const nuevo = { id: Date.now(), cancha: form.cancha, direccion: form.direccion, tipo: form.tipo, genero: form.genero, hora: form.hora, wa: form.wa, falta: form.falta, anotados: 0 }
    setPartidos([nuevo, ...partidos]); setShow(false)
  }

  const filtrados = partidos.filter(p => filtro==='Todos' || p.tipo===filtro || p.genero===filtro)

  return (
    <div style={{minHeight:'100vh',background:'#080a14',color:'white',padding:'20px'}}>
      <style>{`.header{position:sticky;top:0;background:rgba(8,10,20,0.9);padding:10px}.grid{display:grid;gap:12px;margin-top:20px}.card{background:#1a1d2e;padding:15px;border-radius:12px}.modal{position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.7);display:flex;align-items:center;justify-content:center}.modal>div{background:#1e2238;padding:20px;border-radius:15px;width:90%;max-width:350px;display:flex;flex-direction:column;gap:10px} input,select{padding:10px;border-radius:8px;border:none}`}</style>
      
      <header className="header"><div className="logo">FUTBOL<span>-YA</span></div></header>
      <div className="hero"><h1>¿TE FALTA<br/><span>UNO?</span></h1><p>Publicá tu partido y conseguí jugadores en Tucumán</p><button onClick={()=>setShow(true)} style={{padding:'12px 20px',background:'#22c55e',border:'none',borderRadius:'10px',color:'white',fontWeight:'bold',cursor:'pointer',marginTop:'10px'}}>+ Publicar Partido</button></div>
      <div className="filtros">{['Todos','F5','F7','Mixto'].map(f=>(<button key={f} onClick={()=>setFiltro(f)} style={{margin:'5px',padding:'8px 12px',borderRadius:'8px',background:filtro===f?'#22c55e':'#222',color:'white',border:'none'}}>{f}</button>))}</div>
      <div className="grid">{filtrados.map(p=>{ const voy=yoAnotado.includes(p.id); return (<div key={p.id} className="card"><b>{p.cancha}</b> - {p.direccion}<br/>{p.tipo} {p.genero} - {p.hora}hs<br/>Falta: {p.falta} - Anotados: {p.anotados}<br/><button onClick={()=>handleVoy(p.id)} style={{marginTop:'8px',padding:'8px',background:voy?'#ef4444':'#22c55e',border:'none',borderRadius:'8px',color:'white'}}>{voy?'Salir':'¡Voy!'}</button> <a href={`https://wa.me/${p.wa}`} target="_blank" style={{marginLeft:'8px',color:'#25D366'}}>WhatsApp</a></div>)})}</div>

      {show && (<div className="modal" onClick={()=>setShow(false)}><div onClick={e=>e.stopPropagation()}>
        <h3>Publicar partido</h3>
        <input placeholder="Cancha" value={form.cancha} onChange={e=>setForm({...form, cancha:e.target.value})}/>
        <input placeholder="Dirección" value={form.direccion} onChange={e=>setForm({...form, direccion:e.target.value})}/>
        <select value={form.tipo} onChange={e=>setForm({...form, tipo:e.target.value})}><option>F5</option><option>F7</option><option>F11</option></select>
        <select value={form.genero} onChange={e=>setForm({...form, genero:e.target.value})}><option>Masculino</option><option>Femenino</option><option>Mixto</option></select>
        <input placeholder="Hora ej: 21:00" value={form.hora} onChange={e=>setForm({...form, hora:e.target.value})}/>
        
        <label style={{fontSize:'14px',marginTop:'5px'}}>¿Cuántos faltan?</label>
        <select value={form.falta} onChange={e=>setForm({...form, falta:e.target.value})}>
          <option value="1">Falta 1</option>
          <option value="2">Faltan 2</option>
          <option value="3">Faltan 3</option>
          <option value="4">Faltan 4</option>
          <option value="5">Faltan 5+</option>
        </select>

        <input placeholder="WhatsApp ej: 3815551234" value={form.wa} onChange={e=>setForm({...form, wa:e.target.value})}/>
        <button onClick={publicar} style={{background:'#22c55e',color:'white',padding:'10px',border:'none',borderRadius:'8px',fontWeight:'bold'}}>Publicar</button>
        <button onClick={()=>setShow(false)} style={{background:'#333',color:'white',padding:'8px',border:'none',borderRadius:'8px'}}>Cancelar</button>
      </div></div>)}
    </div>
  )
}