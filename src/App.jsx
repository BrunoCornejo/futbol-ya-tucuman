import { useState, useEffect } from 'react'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null

export default function App(){
  const [form,setForm]=useState({zona:"",lugar:"",hora:"",falta:"1", whatsapp:""})
  const [partidos,setPartidos]=useState([
    {id:1, zona:"Yerba Buena", lugar:"La Usina", hora:"22:00", falta:"1", whatsapp:"3811234567"},
    {id:2, zona:"La Perón", lugar:"Morocha", hora:"20:00", falta:"3", whatsapp:"3816487"}
  ])

  const cargar = async()=>{
    if(!supabase) return
    const {data} = await supabase.from('partidos').select('*').order('created_at',{ascending:false})
    if(data) setPartidos(data)
  }
  useEffect(()=>{cargar()},[])

  const publicar= async()=>{
    if(!form.lugar || !form.hora || !form.whatsapp) return alert("Completá cancha, hora y WhatsApp")
    if(supabase){
      const {error}=await supabase.from('partidos').insert([{zona: form.zona, lugar: form.lugar, hora: form.hora, falta: Number(form.falta), whatsapp: form.whatsapp}])
      if(error) return alert(error.message)
      cargar()
    }else{
      setPartidos([{id:Date.now(), ...form}, ...partidos])
    }
    setForm({zona:"",lugar:"",hora:"",falta:"1", whatsapp:""})
    alert("¡Publicado en JUGUEMOS YA!")
  }

  const irAJugar= async(id)=>{
    const partido = partidos.find(p=>p.id===id)
    const actual = Number(partido.falta)
    if(actual<=0) return
    const nuevaFalta = actual - 1

    if(supabase){
      const {error} = await supabase.from('partidos').update({falta: nuevaFalta}).eq('id', id)
      if(error) return alert(error.message)
      cargar()
    }else{
      setPartidos(prev => prev.map(p=> p.id===id ? {...p, falta: String(nuevaFalta)} : p))
    }
    alert("¡Te anotaste para jugar! Se descontó un lugar.")
  }

  const bajarme= async(id)=>{
    if(!confirm("¿Seguro te querés bajar? Se va a liberar un lugar.")) return
    const partido = partidos.find(p=>p.id===id)
    const actual = Number(partido.falta)
    if(actual>=9) return
    const nuevaFalta = actual + 1

    if(supabase){
      const {error} = await supabase.from('partidos').update({falta: nuevaFalta}).eq('id', id)
      if(error) return alert(error.message)
      cargar()
    }else{
      setPartidos(prev => prev.map(p=> p.id===id ? {...p, falta: String(nuevaFalta)} : p))
    }
    alert("Te bajaste del partido. Se liberó un lugar.")
  }

  const abrirWhatsApp=(p)=>{
    window.open(`https://wa.me/54${p.whatsapp}?text=Hola! Vi tu partido en ${p.lugar} a las ${p.hora}hs - JUGUEMOS YA TUCUMAN`, '_blank')
  }

  return(
    <div style={{minHeight:'100vh', background:'#f1f5f9', display:'flex', justifyContent:'center', fontFamily:'system-ui'}}>
      <div style={{width:'100%', maxWidth:440, background:'white', minHeight:'100vh', padding:28, boxShadow:'0 0 40px rgba(0,0,0,0.06)'}}>
        <div style={{marginBottom:24}}>
          <h1 style={{fontWeight:900, fontSize:28, color:'#0f172a', margin:0, letterSpacing:-1}}>JUGUEMOS YA</h1>
          <h2 style={{fontWeight:900, fontSize:28, color:'#1d4ed8', margin:0, marginTop:-8, letterSpacing:-1}}>TUCUMAN</h2>
          <p style={{color:'#64748b', fontSize:13, marginTop:10, background:'#f8fafc', padding:'6px 10px', borderRadius:8, display:'inline-block'}}>⚽ Conectá jugadores que les falta uno</p>
        </div>

        <div style={{display:'grid', gap:12, background:'white', padding:18, borderRadius:20, border:'1px solid #e2e8f0', boxShadow:'0 4px 20px rgba(0,0,0,0.04)'}}>
          <input style={{width:'100%', padding:'14px 16px', borderRadius:12, border:'1px solid #e2e8f0', fontSize:14, background:'#f8fafc', outline:'none'}} placeholder="📍 Zona Ej: Yerba Buena" value={form.zona} onChange={e=>setForm({...form,zona:e.target.value})}/>
          <input style={{width:'100%', padding:'14px 16px', borderRadius:12, border:'1px solid #e2e8f0', fontSize:14, background:'#f8fafc', outline:'none'}} placeholder="🏟️ Cancha Ej: Morocha" value={form.lugar} onChange={e=>setForm({...form,lugar:e.target.value})}/>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:12}}>
            <input style={{padding:'14px 16px', borderRadius:12, border:'1px solid #e2e8f0', fontSize:14, background:'#f8fafc', outline:'none'}} type="time" value={form.hora} onChange={e=>setForm({...form,hora:e.target.value})}/>
            <select style={{padding:'14px 16px', borderRadius:12, border:'1px solid #e2e8f0', fontSize:14, background:'#f8fafc', outline:'none'}} value={form.falta} onChange={e=>setForm({...form,falta:e.target.value})}>
              <option value="1">Falta 1</option><option value="2">Faltan 2</option><option value="3">Faltan 3</option><option value="4">Faltan 4</option><option value="5">Faltan 5</option><option value="6">Faltan 6</option><option value="7">Faltan 7</option><option value="8">Faltan 8</option><option value="9">Faltan 9</option>
            </select>
          </div>
          <input style={{width:'100%', padding:'14px 16px', borderRadius:12, border:'1px solid #e2e8f0', fontSize:14, background:'#f8fafc', outline:'none'}} placeholder="📱 Tu WhatsApp 381..." value={form.whatsapp} onChange={e=>setForm({...form,whatsapp:e.target.value})}/>
          <button onClick={publicar} style={{width:'100%', background:'#0f172a', color:'white', padding:15, borderRadius:12, fontWeight:800, fontSize:15, border:'none', cursor:'pointer', marginTop:4}}>Publicar partido →</button>
        </div>

        <div style={{marginTop:30}}>
          <h3 style={{fontWeight:800, fontSize:13, color:'#0f172a', marginBottom:14, letterSpacing:0.5, textTransform:'uppercase'}}>Partidos de hoy • {partidos.length}</h3>
          {partidos.map(p=>(
            <div key={p.id} style={{background:'white', border:'1px solid #f1f5f9', borderRadius:18, padding:16, marginBottom:12, display:'flex', justifyContent:'space-between', alignItems:'center', boxShadow:'0 2px 10px rgba(0,0,0,0.03)'}}>
              <div style={{flex:1}}>
                <div style={{fontWeight:800, fontSize:14.5, color:'#0f172a', display:'flex', gap:8}}>{p.lugar} {Number(p.falta)===0 && <span style={{background:'#dcfce7', color:'#16a34a', fontSize:10, padding:'2px 8px', borderRadius:10}}>COMPLETO</span>}</div>
                <div style={{fontSize:11.5, color:'#94a3b8', marginTop:4}}>{p.zona} • {p.hora}hs • <span style={{color: Number(p.falta)===0 ? '#16a34a' : '#0f172a', fontWeight:700}}>{Number(p.falta)===0 ? 'Completo' : `Faltan ${p.falta}`}</span> • {p.whatsapp}</div>
                <div style={{display:'flex', gap:8, marginTop:10}}>
                  <button disabled={Number(p.falta)===0} onClick={()=>irAJugar(p.id)} style={{background: Number(p.falta)===0 ? '#e2e8f0' : '#0ea5e9', color:'white', border:'none', padding:'7px 14px', borderRadius:9, fontSize:12, fontWeight:700, cursor:'pointer'}}>{Number(p.falta)===0 ? 'Completo' : 'Ir a jugar'}</button>
                  <button onClick={()=>bajarme(p.id)} style={{background:'#f8fafc', color:'#64748b', border:'1px solid #e2e8f0', padding:'7px 14px', borderRadius:9, fontSize:12, fontWeight:700, cursor:'pointer'}}>Bajarme</button>
                </div>
              </div>
              <button onClick={()=>abrirWhatsApp(p)} style={{background:'white', color:'#0ea5e9', border:'1px solid #e0f2fe', padding:'8px 12px', borderRadius:20, fontSize:11, fontWeight:800, cursor:'pointer', marginLeft:12}}>WhatsApp</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}