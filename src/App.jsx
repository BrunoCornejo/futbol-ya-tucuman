import { useState, useEffect } from 'react'

export default function App(){
  const [form,setForm]=useState({zona:"",lugar:"",hora:"",falta:"1"})
  const [partidos,setPartidos]=useState([
    {id:1, zona:"Yerba Buena", lugar:"La Usina", hora:"22:00", falta:"1"},
    {id:2, zona:"Centro", lugar:"Complejo Ledesma", hora:"21:00", falta:"2"}
  ])

  const publicar=()=>{
    if(!form.lugar||!form.hora) return alert("Falta cancha y hora")
    setPartidos([{id:Date.now(), ...form}, ...partidos])
    setForm({zona:"",lugar:"",hora:"",falta:"1"})
    alert("¡Publicado para todo Tucuman!")
  }

  return(
    <div style={{maxWidth:480, margin:'0 auto', padding:20, fontFamily:'sans-serif', background:'#f8f8f8', minHeight:'100vh'}}>
      <h1 style={{fontWeight:900, fontSize:22}}>JUGUEMOS YA - TUCUMAN</h1>
      <p>Conectá jugadores que les falta uno</p>
      
      <div style={{display:'grid', gap:10, background:'white', padding:16, borderRadius:16, marginTop:10}}>
        <input placeholder="Zona Ej: Yerba Buena" value={form.zona} onChange={e=>setForm({...form,zona:e.target.value})} style={{padding:12, borderRadius:10, border:'1px solid #ddd'}}/>
        <input placeholder="Cancha Ej: La Usina" value={form.lugar} onChange={e=>setForm({...form,lugar:e.target.value})} style={{padding:12, borderRadius:10, border:'1px solid #ddd'}}/>
        <input type="time" value={form.hora} onChange={e=>setForm({...form,hora:e.target.value})} style={{padding:12, borderRadius:10, border:'1px solid #ddd'}}/>
        <select value={form.falta} onChange={e=>setForm({...form,falta:e.target.value})} style={{padding:12, borderRadius:10}}>
          <option value="1">Falta 1 jugador</option>
          <option value="2">Faltan 2</option>
        </select>
        <button onClick={publicar} style={{padding:14, background:'black', color:'white', borderRadius:12, fontWeight:700, border:'none'}}>Publicar</button>
      </div>

      <div style={{marginTop:20}}>
        <h3>Partidos de hoy:</h3>
        {partidos.map(p=>(
          <div key={p.id} style={{background:'white', padding:12, borderRadius:12, marginBottom:10, display:'flex', justifyContent:'space-between'}}>
            <div><b>{p.lugar}</b><br/><small>{p.zona} - {p.hora}hs - Faltan {p.falta}</small></div>
            <a href={`https://wa.me/54381${Math.floor(Math.random()*9999999)}?text=Me sumo a ${p.lugar} ${p.hora}`}><button style={{background:'#22c55e', color:'white', border:'none', padding:'8px 12px', borderRadius:8}}>WhatsApp</button></a>
          </div>
        ))}
      </div>
    </div>
  )
}