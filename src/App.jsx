import { useState, useEffect } from 'react'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null

export default function App(){
  const [form,setForm]=useState({zona:"",lugar:"",hora:"",falta:"1", whatsapp:""})
  const [partidos,setPartidos]=useState([])

  const cargar = async()=>{
    if(!supabase){
      setPartidos([
        {id:1, zona:"Yerba Buena", lugar:"La Usina", hora:"22:00", falta:"1", whatsapp:"3811234567"},
        {id:2, zona:"Centro", lugar:"Complejo Ledesma", hora:"21:00", falta:"2", whatsapp:"3817654321"}
      ])
      return
    }
    const {data} = await supabase.from('partidos').select('*').order('created_at',{ascending:false})
    if(data) setPartidos(data)
  }
  useEffect(()=>{cargar()},[])

  const publicar= async()=>{
    if(!form.lugar || !form.hora || !form.whatsapp) return alert("Completá cancha, hora y WhatsApp")
    if(supabase){
      const {error}=await supabase.from('partidos').insert([{...form, falta: Number(form.falta)}])
      if(error) return alert(error.message)
    }else{
      setPartidos([{id:Date.now(), ...form}, ...partidos])
    }
    setForm({zona:"",lugar:"",hora:"",falta:"1", whatsapp:""})
    alert("¡Publicado en JUGUEMOS YA!")
    cargar()
  }

  const irAJugar=(p)=>{
    alert(`¡Te anotaste en ${p.lugar} a las ${p.hora}hs! Ahora se abre WhatsApp para avisar.`)
    window.open(`https://wa.me/54${p.whatsapp}?text=Hola! Me sumo a ${p.lugar} a las ${p.hora}hs - lo vi en JUGUEMOS YA TUCUMAN`, '_blank')
  }

  const bajarme= async(id)=>{
    if(!confirm("¿Seguro te querés bajar del partido?")) return
    if(supabase) await supabase.from('partidos').delete().eq('id',id)
    else setPartidos(partidos.filter(p=>p.id!==id))
    alert("Te bajaste del partido")
    cargar()
  }

  return(
    <div style={{minHeight:'100vh', background:'#f1f5f9', display:'flex', justifyContent:'center', fontFamily:'Inter, system-ui, sans-serif'}}>
      <div style={{width:'100%', maxWidth:440, background:'white', minHeight:'100vh', padding:28, boxShadow:'0 0 40px rgba(0,0,0,0.04)'}}>
        <div style={{marginBottom:24}}>
          <h1 style={{fontWeight:900, fontSize:26, letterSpacing:-0.5, color:'#0f172a', margin:0}}>JUGUEMOS YA</h1>
          <h2 style={{fontWeight:900, fontSize:26, letterSpacing:-0.5, color:'#1e40af', margin:0, marginTop:-6}}>TUCUMAN</h2>
          <p style={{color:'#64748b', fontSize:14, marginTop:8}}>Conectá jugadores que les falta uno. En segundos.</p>
        </div>

        <div style={{display:'grid', gap:12, background:'#f8fafc', padding:16, borderRadius:20, border:'1px solid #e2e8f0'}}>
          <input style={{width:'100%', padding:'14px 16px', borderRadius:12, border:'1px solid #e2e8f0', fontSize:14, outline:'none', background:'white'}} placeholder="📍 Zona Ej: Yerba Buena" value={form.zona} onChange={e=>setForm({...form,zona:e.target.value})}/>
          <input style={{width:'100%', padding:'14px 16px', borderRadius:12, border:'1px solid #e2e8f0', fontSize:14, outline:'none', background:'white'}} placeholder="🏟️ Cancha Ej: La Usina" value={form.lugar} onChange={e=>setForm({...form,lugar:e.target.value})}/>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:12}}>
            <input style={{padding:'14px 16px', borderRadius:12, border:'1px solid #e2e8f0', fontSize:14, outline:'none', background:'white'}} type="time" value={form.hora} onChange={e=>setForm({...form,hora:e.target.value})}/>
            <select style={{padding:'14px 16px', borderRadius:12, border:'1px solid #e2e8f0', fontSize:14, outline:'none', background:'white'}} value={form.falta} onChange={e=>setForm({...form,falta:e.target.value})}>
              <option value="1">Falta 1</option><option value="2">Faltan 2</option><option value="3">Faltan 3</option><option value="4">Faltan 4</option><option value="5">Faltan 5</option><option value="6">Faltan 6</option><option value="7">Faltan 7</option><option value="8">Faltan 8</option><option value="9">Faltan 9</option>
            </select>
          </div>
          <input style={{width:'100%', padding:'14px 16px', borderRadius:12, border:'1px solid #e2e8f0', fontSize:14, outline:'none', background:'white'}} placeholder="📱 Tu WhatsApp 381..." value={form.whatsapp} onChange={e=>setForm({...form,whatsapp:e.target.value})}/>
          <button onClick={publicar} style={{width:'100%', background:'#0f172a', color:'white', padding:15, borderRadius:12, fontWeight:800, fontSize:15, border:'none', cursor:'pointer', marginTop:4}}>Publicar partido →</button>
        </div>

        <div style={{marginTop:32}}>
          <h3 style={{fontWeight:800, fontSize:14, color:'#0f172a', marginBottom:12}}>Partidos de hoy • {partidos.length}</h3>
          {partidos.map(p=>(
            <div key={p.id} style={{background:'white', border:'1px solid #f1f5f9', borderRadius:16, padding:14, marginBottom:10, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <div style={{flex:1}}>
                <div style={{fontWeight:800, fontSize:14, color:'#0f172a'}}>{p.lugar}</div>
                <div style={{fontSize:12, color:'#64748b', marginTop:2}}>{p.zona} • {p.hora}hs • Faltan {p.falta} • {p.whatsapp}</div>
                <div style={{display:'flex', gap:8, marginTop:8}}>
                  <button onClick={()=>irAJugar(p)} style={{background:'#22c55e', color:'white', border:'none', padding:'6px 12px', borderRadius:8, fontSize:12, fontWeight:700, cursor:'pointer'}}>Ir a jugar</button>
                  <button onClick={()=>bajarme(p.id)} style={{background:'#fff1f2', color:'#e11d48', border:'none', padding:'6px 12px', borderRadius:8, fontSize:12, fontWeight:700, cursor:'pointer'}}>Bajarme</button>
                </div>
              </div>
              <button onClick={()=>irAJugar(p)} style={{background:'#dcfce7', color:'#16a34a', border:'none', padding:'8px 12px', borderRadius:20, fontSize:11, fontWeight:800, cursor:'pointer', marginLeft:10}}>WhatsApp</button>
            </div>
          ))}
          {partidos.length===0 && <p style={{fontSize:13, color:'#94a3b8', textAlign:'center', marginTop:20}}>No hay partidos, ¡sé el primero en publicar!</p>}
        </div>
      </div>
    </div>
  )
}