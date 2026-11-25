import { useState, useEffect } from 'react'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null

export default function App(){
  const [form,setForm]=useState({zona:"",lugar:"",hora:"",falta:"1", whatsapp:""})
  const [partidos,setPartidos]=useState([
    {id:1, zona:"Yerba Buena", lugar:"La Usina", hora:"22:00", falta:"1", whatsapp:"3811234567"},
    {id:2, zona:"Centro", lugar:"Complejo Ledesma", hora:"21:00", falta:"2", whatsapp:"3817654321"}
  ])

  const cargar = async()=>{
    if(!supabase) return
    const {data} = await supabase.from('partidos').select('*').order('created_at',{ascending:false})
    if(data) setPartidos(data)
  }
  useEffect(()=>{cargar()},[])

  const publicar= async()=>{
    if(!form.lugar || !form.hora || !form.whatsapp) return alert("Completá cancha, hora y WhatsApp")
    const nuevo = {id:Date.now(), ...form}
    if(supabase){
      const {error}=await supabase.from('partidos').insert([{...form, falta: Number(form.falta)}])
      if(error) return alert(error.message)
      cargar()
    }else{
      setPartidos([nuevo, ...partidos])
    }
    setForm({zona:"",lugar:"",hora:"",falta:"1", whatsapp:""})
    alert("¡Publicado en JUGUEMOS YA!")
  }

  const irAJugar=(p)=>{
    alert(`¡Te anotaste en ${p.lugar} a las ${p.hora}hs! Ahora se abre WhatsApp.`)
    window.open(`https://wa.me/54${p.whatsapp}?text=Hola! Me sumo a ${p.lugar} a las ${p.hora}hs - JUGUEMOS YA TUCUMAN`, '_blank')
  }

  const bajarme=(id)=>{
    if(!confirm("¿Seguro te querés bajar?")) return
    if(supabase){
      supabase.from('partidos').delete().eq('id',id).then(()=>{alert("Te bajaste"); cargar()})
    }else{
      // ARREGLADO: ahora sí resta de verdad
      setPartidos(prev => prev.filter(p=>p.id!==id))
      alert("Te bajaste del partido")
    }
  }

  return(
    <div style={{minHeight:'100vh', background:'#f1f5f9', display:'flex', justifyContent:'center', fontFamily:'Inter, system-ui'}}>
      <div style={{width:'100%', maxWidth:440, background:'white', minHeight:'100vh', padding:28}}>
        <h1 style={{fontWeight:900, fontSize:26, color:'#0f172a', margin:0}}>JUGUEMOS YA</h1>
        <h2 style={{fontWeight:900, fontSize:26, color:'#1e40af', margin:0, marginTop:-6}}>TUCUMAN</h2>
        <p style={{color:'#64748b', fontSize:14, marginTop:8}}>Conectá jugadores que les falta uno.</p>

        <div style={{display:'grid', gap:12, background:'#f8fafc', padding:16, borderRadius:20, border:'1px solid #e2e8f0', marginTop:24}}>
          <input style={{width:'100%', padding:14, borderRadius:12, border:'1px solid #e2e8f0', fontSize:14, background:'white'}} placeholder="📍 Zona Ej: Yerba Buena" value={form.zona} onChange={e=>setForm({...form,zona:e.target.value})}/>
          <input style={{width:'100%', padding:14, borderRadius:12, border:'1px solid #e2e8f0', fontSize:14, background:'white'}} placeholder="🏟️ Cancha Ej: La Usina" value={form.lugar} onChange={e=>setForm({...form,lugar:e.target.value})}/>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:12}}>
            <input style={{padding:14, borderRadius:12, border:'1px solid #e2e8f0', fontSize:14, background:'white'}} type="time" value={form.hora} onChange={e=>setForm({...form,hora:e.target.value})}/>
            <select style={{padding:14, borderRadius:12, border:'1px solid #e2e8f0', fontSize:14, background:'white'}} value={form.falta} onChange={e=>setForm({...form,falta:e.target.value})}>
              <option value="1">Falta 1</option><option value="2">Faltan 2</option><option value="3">Faltan 3</option><option value="4">Faltan 4</option><option value="5">Faltan 5</option><option value="6">Faltan 6</option><option value="7">Faltan 7</option><option value="8">Faltan 8</option><option value="9">Faltan 9</option>
            </select>
          </div>
          <input style={{width:'100%', padding:14, borderRadius:12, border:'1px solid #e2e8f0', fontSize:14, background:'white'}} placeholder="📱 Tu WhatsApp 381..." value={form.whatsapp} onChange={e=>setForm({...form,whatsapp:e.target.value})}/>
          <button onClick={publicar} style={{width:'100%', background:'#0f172a', color:'white', padding:15, borderRadius:12, fontWeight:800, border:'none', cursor:'pointer'}}>Publicar partido →</button>
        </div>

        <div style={{marginTop:32}}>
          <h3 style={{fontWeight:800, fontSize:14, color:'#0f172a', marginBottom:12}}>Partidos de hoy • {partidos.length}</h3>
          {partidos.map(p=>(
            <div key={p.id} style={{border:'1px solid #f1f5f9', borderRadius:16, padding:14, marginBottom:10, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <div>
                <div style={{fontWeight:800, fontSize:14}}>{p.lugar}</div>
                <div style={{fontSize:12, color:'#64748b'}}>{p.zona} • {p.hora}hs • Faltan {p.falta} • {p.whatsapp}</div>
                <div style={{display:'flex', gap:8, marginTop:8}}>
                  <button onClick={()=>irAJugar(p)} style={{background:'#22c55e', color:'white', border:'none', padding:'6px 12px', borderRadius:8, fontSize:12, fontWeight:700, cursor:'pointer'}}>Ir a jugar</button>
                  <button onClick={()=>bajarme(p.id)} style={{background:'#fff1f2', color:'#e11d48', border:'none', padding:'6px 12px', borderRadius:8, fontSize:12, fontWeight:700, cursor:'pointer'}}>Bajarme</button>
                </div>
              </div>
              <button onClick={()=>irAJugar(p)} style={{background:'#dcfce7', color:'#16a34a', border:'none', padding:'8px 12px', borderRadius:20, fontSize:11, fontWeight:800, cursor:'pointer'}}>WhatsApp</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}