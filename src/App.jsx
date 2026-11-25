import { useState } from 'react'

export default function App(){
  const [form,setForm]=useState({zona:"",lugar:"",hora:"",falta:"1", whatsapp:""})
  const [partidos,setPartidos]=useState([
    {id:1, zona:"Yerba Buena", lugar:"La Usina", hora:"22:00", falta:"1", whatsapp:"3811234567"},
    {id:2, zona:"Centro", lugar:"Complejo Ledesma", hora:"21:00", falta:"2", whatsapp:"3817654321"}
  ])

  const publicar=()=>{
    if(!form.lugar||!form.hora||!form.whatsapp) return alert("Completa cancha, hora y WhatsApp")
    setPartidos([{id:Date.now(), ...form}, ...partidos])
    setForm({zona:"",lugar:"",hora:"",falta:"1", whatsapp:""})
    alert("¡Publicado! Ahora todos en Tucuman lo ven")
  }

  const irAJugar=(p)=>{
    alert(`¡Te anotaste en ${p.lugar} a las ${p.hora}hs!`)
    window.open(`https://wa.me/54${p.whatsapp}?text=Hola! Me sumo a tu partido en ${p.lugar} a las ${p.hora}hs. Vi tu publicacion en JUGUEMOS YA`, '_blank')
  }

  const bajarme=(id)=>{
    if(confirm("¿Seguro te queres bajar del partido?")){
      setPartidos(partidos.filter(p=>p.id!==id))
      alert("Te bajaste del partido")
    }
  }

  return(
    <div style={{maxWidth:480, margin:'0 auto', padding:20, fontFamily:'sans-serif', background:'#f8fafc', minHeight:'100vh'}}>
      <h1 style={{fontWeight:900, fontSize:22}}>JUGUEMOS YA - TUCUMAN</h1>
      <p style={{color:'#64748b'}}>Conectá jugadores que les falta uno</p>
      
      <div style={{display:'grid', gap:10, background:'white', padding:16, borderRadius:16, marginTop:15, boxShadow:'0 1px 3px rgba(0,0,0,0.1)'}}>
        <input placeholder="Zona Ej: Yerba Buena" value={form.zona} onChange={e=>setForm({...form,zona:e.target.value})} style={{padding:12, borderRadius:10, border:'1px solid #ddd'}}/>
        <input placeholder="Cancha Ej: La Usina" value={form.lugar} onChange={e=>setForm({...form,lugar:e.target.value})} style={{padding:12, borderRadius:10, border:'1px solid #ddd'}}/>
        <input type="time" value={form.hora} onChange={e=>setForm({...form,hora:e.target.value})} style={{padding:12, borderRadius:10, border:'1px solid #ddd'}}/>
        <select value={form.falta} onChange={e=>setForm({...form,falta:e.target.value})} style={{padding:12, borderRadius:10}}>
          <option value="1">Falta 1 jugador</option>
          <option value="2">Faltan 2</option>
          <option value="3">Faltan 3</option>
        </select>
        <input placeholder="Tu WhatsApp 381..." value={form.whatsapp} onChange={e=>setForm({...form,whatsapp:e.target.value})} style={{padding:12, borderRadius:10, border:'1px solid #ddd'}}/>
        <button onClick={publicar} style={{padding:14, background:'#0f172a', color:'white', borderRadius:12, fontWeight:700, border:'none', cursor:'pointer'}}>Publicar</button>
      </div>

      <div style={{marginTop:20}}>
        <h3>Partidos de hoy:</h3>
        {partidos.map(p=>(
          <div key={p.id} style={{background:'white', padding:14, borderRadius:12, marginBottom:12, boxShadow:'0 1px 2px rgba(0,0,0,0.05)'}}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <div><b>{p.lugar}</b><br/><small style={{color:'#64748b'}}>{p.zona} - {p.hora}hs - Faltan {p.falta} - WA: {p.whatsapp}</small></div>
            </div>
            <div style={{display:'flex', gap:8, marginTop:10}}>
              <button onClick={()=>irAJugar(p)} style={{flex:1, background:'#22c55e', color:'white', border:'none', padding:'10px', borderRadius:8, fontWeight:700, cursor:'pointer'}}>Ir a jugar</button>
              <button onClick={()=>bajarme(p.id)} style={{flex:1, background:'#fee2e2', color:'#dc2626', border:'none', padding:'10px', borderRadius:8, fontWeight:700, cursor:'pointer'}}>Bajarme</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}