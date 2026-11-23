import { useState, useEffect } from 'react'

const INICIALES = [
  { id: 1, cancha: "El Ciclón", direccion: "Perú 1000, Yerba Buena", tipo: "F5", genero: "Masculino", falta: 1, hora: "Hoy 22:00", zona: "Yerba Buena", anotados: 9, max: 10, wa: "3815123456" },
  { id: 2, cancha: "La Usina", direccion: "Av. Mate de Luna 3000", tipo: "F7", genero: "Mixto", falta: 2, hora: "Mañana 20:00", zona: "SM Tucumán", anotados: 12, max: 14, wa: "3815987654" },
]

export default function App() {
  const [partidos, setPartidos] = useState(()=>{ const s=localStorage.getItem('futbol-ya-v2'); return s?JSON.parse(s):INICIALES })
  const [filtro, setFiltro] = useState('Todos')
  const [yoAnotado, setYoAnotado] = useState([])
  const [show, setShow] = useState(false)
  const [form, setForm] = useState({cancha:'', direccion:'', tipo:'F5', genero:'Masculino', hora:'', wa:''})
  useEffect(()=>{ localStorage.setItem('futbol-ya-v2', JSON.stringify(partidos)) }, [partidos])
  const filtrados = partidos.filter(p => filtro==='Todos'?true:filtro==='Mixto'?p.genero==='Mixto':p.tipo===filtro)
  
  const handleVoy = (id) => {
    const voy = yoAnotado.includes(id)
    if(voy){ setYoAnotado(yoAnotado.filter(x=>x!==id)); setPartidos(partidos.map(p=>p.id===id?{...p, anotados:p.anotados-1, falta:p.falta+1}:p)) } 
    else { setYoAnotado([...yoAnotado, id]); setPartidos(partidos.map(p=>p.id===id?{...p, anotados:p.anotados+1, falta:p.falta-1}:p)) }
  }
  
  const publicar = () => {
    if(!form.cancha || !form.direccion || !form.hora || !form.wa) return alert('Completa todo')
    const nuevo = { id: Date.now(), cancha: form.cancha, direccion: form.direccion, tipo: form.tipo, genero: form.genero, falta: 1, hora: form.hora, zona: 'Tucumán', anotados: 0, max: form.tipo==='F5'?10:14, wa: form.wa }
    setPartidos([nuevo, ...partidos]); setShow(false)
  }

  return (
    <div style={{minHeight:'100vh',background:'#080a14',color:'white',fontFamily:'Inter,sans-serif'}}>
      <style>{`.header{position:sticky;top:0;background:rgba(8,10,20,.9);padding:16px 24px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #222} .logo{font-weight:900} .logo span{color:#34d399} .btn-pub{background:white;color:black;border:none;padding:12px 20px;border-radius:999px;font-weight:800;cursor:pointer} .hero{max-width:1100px;margin:0 auto;padding:40px 24px} .hero h1{font-size:60px;font-weight:900;line-height:.9} .hero h1 span{color:#34d399} .filtros{display:flex;gap:8px;padding:0 24px;max-width:1100px;margin:0 auto} .filtros button{border:1px solid #333;background:#1a1a28;color:#999;padding:10px 22px;border-radius:999px;font-weight:700;cursor:pointer} .filtros button.active{background:#34d399;color:black} .grid{max-width:1100px;margin:24px auto;padding:0 24px 100px;display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:16px} .card{background:#12131d;border:1px solid #222;border-radius:28px;padding:24px} .btn{padding:12px;border-radius:999px;font-weight:800;border:none;cursor:pointer;text-align:center;text-decoration:none;display:block} .btn-voy{background:white;color:black} .btn-voy.ya{background:#34d399} .btn-wa{background:transparent;border:1px solid #333;color:white} .modal{position:fixed;inset:0;background:rgba(0,0,0,.8);display:flex;align-items:center;justify-content:center;padding:16px;z-index:50} .modal-box{background:#161725;border:1px solid #333;border-radius:32px;padding:28px;width:100%;max-width:440px} .input{width:100%;background:#0a0b14;border:1px solid #333;border-radius:14px;padding:12px 16px;color:white;margin-top:10px;outline:none}`}</style>
      <header className="header"><div className="logo">FUTBOL<span>-YA</span> Tucumán</div><button className="btn-pub" onClick={()=>setShow(true)}>+ Me falta uno</button></header>
      <div className="hero"><h1>¿TE FALTA<br/><span>UNO?</span></h1><p style={{opacity:.6}}>Cancha + dirección + WhatsApp. Funciona en tu celular y queda guardado.</p></div>
      <div className="filtros">{['Todos','F5','F7','Mixto'].map(f=>(<button key={f} className={filtro===f?'active':''} onClick={()=>setFiltro(f)}>{f}</button>))}</div>
      <div className="grid">{filtrados.map(p=>{ const voy=yoAnotado.includes(p.id); return (<div key={p.id} className="card"><div style={{display:'flex',justifyContent:'space-between',fontSize:12}}><span style={{background:'#fff',color:'#000',padding:'4px 10px',borderRadius:999,fontWeight:800}}>{p.tipo} - {p.genero}</span><span style={{opacity:.5}}>{p.hora}</span></div><div style={{fontSize:22,fontWeight:800,marginTop:14}}>{p.cancha}</div><div style={{fontSize:13,opacity:.5}}>📍 {p.direccion}</div><div style={{color:'#34d399',fontWeight:800,marginTop:6}}>{p.falta>0?`Faltan ${p.falta}`:'¡Completo!'}</div><div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8,marginTop:18}}><button className={`btn btn-voy ${voy?'ya':''}`} onClick={()=>handleVoy(p.id)}>{voy?'✓ Voy!':'Voy a jugar'}</button><a className="btn btn-wa" href={`https://wa.me/549${p.wa}`} target="_blank">WhatsApp</a></div></div>)})}</div>
      {show && (<div className="modal" onClick={()=>setShow(false)}><div className="modal-box" onClick={e=>e.stopPropagation()}><h3 style={{fontWeight:900,fontSize:20}}>Publicar partido</h3><input className="input" placeholder="Nombre cancha" value={form.cancha} onChange={e=>setForm({...form, cancha:e.target.value})}/><input className="input" placeholder="Dirección exacta" value={form.direccion} onChange={e=>setForm({...form, direccion:e.target.value})}/><input className="input" placeholder="Hora: Ej Hoy 22:00" value={form.hora} onChange={e=>setForm({...form, hora:e.target.value})}/><input className="input" placeholder="Tu WhatsApp: 381..." value={form.wa} onChange={e=>setForm({...form, wa:e.target.value})}/><div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginTop:14}}><button className="btn btn-wa" onClick={()=>setShow(false)}>Cancelar</button><button className="btn btn-voy ya" onClick={publicar}>Publicar</button></div></div></div>)}
    </div>
  )
}