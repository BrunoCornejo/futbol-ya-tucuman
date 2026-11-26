import { useState, useEffect } from 'react'
import { createClient } from '@supabase/supabase-js'

// CLAVES - Si no tenes .env, Vercel las agarra de acá
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null

export default function App(){
  const [form,setForm]=useState({zona:"",lugar:"",hora:"",falta:"1", whatsapp:"", fecha:""})
  const [partidos,setPartidos]=useState([])
  const hoyISO = new Date().toISOString().split('T')[0]

  const cargar = async()=>{
    if(!supabase) return
    const {data} = await supabase.from('partidos').select('*').order('fecha',{ascending:true}).order('hora',{ascending:true})
    if(!data) return
    const ahora = new Date()
    for(let p of data){
      if(p.fecha && p.hora){
        const partidoFechaHora = new Date(`${p.fecha}T${p.hora}`)
        if(ahora > partidoFechaHora){
          await supabase.from('partidos').delete().eq('id', p.id)
        }
      }
    }
    const {data: limpios} = await supabase.from('partidos').select('*').order('fecha',{ascending:true}).order('hora',{ascending:true})
    if(limpios) setPartidos(limpios)
  }
  useEffect(()=>{cargar()},[])

  const publicar= async()=>{
    if(!supabase){
      alert("ERROR: Faltan las claves de Supabase en Vercel. Revisa el .env")
      return
    }
    if(!form.lugar || !form.hora || !form.whatsapp || !form.fecha) return alert("Completá día, cancha, hora y WhatsApp")
    const {error}=await supabase.from('partidos').insert([{zona: form.zona, lugar: form.lugar, hora: form.hora, fecha: form.fecha, falta: Number(form.falta), whatsapp: form.whatsapp}])
    if(error) return alert("Error al publicar: " + error.message)
    setForm({zona:"",lugar:"",hora:"",falta:"1", whatsapp:"", fecha:""})
    cargar()
    alert("¡Partido publicado!")
  }

  const irAJugar= async(id)=>{
    const p = partidos.find(x=>x.id===id)
    if(Number(p.falta)<=0) return
    await supabase.from('partidos').update({falta: Number(p.falta)-1}).eq('id', id)
    cargar()
  }
  const bajarme= async(id)=>{
    if(!confirm("¿Te bajás?")) return
    const p = partidos.find(x=>x.id===id)
    await supabase.from('partidos').update({falta: Number(p.falta)+1}).eq('id', id)
    cargar()
  }
  const abrirWhatsApp=(p)=>{
    window.open(`https://wa.me/54${p.whatsapp}?text=Hola! Vi tu partido en ${p.lugar} el ${p.fecha} a las ${p.hora}hs - JUGUEMOS YA`, '_blank')
  }
  const formatearFecha = (f)=>{
    if(!f) return ''
    return new Date(f+'T12:00:00').toLocaleDateString('es-AR',{weekday:'short', day:'numeric', month:'short'})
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
            <input style={{padding:'14px 16px', borderRadius:12, border:'1px solid #e2e8f0', fontSize:14, background:'#f8fafc', outline:'none'}} type="date" min={hoyISO} value={form.fecha} onChange={e=>setForm({...form,fecha:e.target.value})}/>
            <input style={{padding:'14px 16px', borderRadius:12, border:'1px solid #e2e8f0', fontSize:14, background:'#f8fafc', outline:'none'}} type="time" value={form.hora} onChange={e=>setForm({...form,hora:e.target.value})}/>
          </div>
          <select style={{width:'100%', padding:'14px 16px', borderRadius:12, border:'1px solid #e2e8f0', fontSize:14, background:'#f8fafc', outline:'none'}} value={form.falta} onChange={e=>setForm({...form,falta:e.target.value})}>
            <option value="1">Falta 1</option><option value="2">Faltan 2</option><option value="3">Faltan 3</option><option value="4">Faltan 4</option><option value="5">Faltan 5</option>
          </select>
          <input style={{width:'100%', padding:'14px 16px', borderRadius:12, border:'1px solid #e2e8f0', fontSize:14, background:'#f8fafc', outline:'none'}} placeholder="📱 Tu WhatsApp 381..." value={form.whatsapp} onChange={e=>setForm({...form,whatsapp:e.target.value})}/>
          <button onClick={publicar} style={{width:'100%', background:'#0f172a', color:'white', padding:15, borderRadius:12, fontWeight:800, fontSize:15, border:'none', cursor:'pointer', marginTop:4}}>Publicar partido →</button>
        </div>
        <div style={{marginTop:30}}>
          <h3 style={{fontWeight:800, fontSize:13, color:'#0f172a', marginBottom:14, textTransform:'uppercase'}}>Ordenado por día y hora • {partidos.length}</h3>
          {partidos.map(p=>(
            <div key={p.id} style={{background:'white', border:'1px solid #f1f5f9', borderRadius:18, padding:16, marginBottom:12, display:'flex', justifyContent:'space-between', alignItems:'center', boxShadow:'0 2px 10px rgba(0,0,0,0.03)'}}>
              <div style={{flex:1}}>
                <div style={{fontWeight:800, fontSize:14.5, color:'#0f172a'}}>{p.lugar} <span style={{background:'#eff6ff', color:'#1d4ed8', fontSize:10, padding:'3px 8px', borderRadius:10, marginLeft:6, textTransform:'capitalize'}}>{formatearFecha(p.fecha)}</span></div>
                <div style={{fontSize:11.5, color:'#94a3b8', marginTop:4}}>{p.zona} • {p.hora}hs • <span style={{color:'#0f172a', fontWeight:700}}>{Number(p.falta)===0 ? 'Completo' : `Faltan ${p.falta}`}</span></div>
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