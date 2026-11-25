import { useState, useEffect } from 'react'
import { createClient } from '@supabase/supabase-js'

const supabase = import.meta.env.VITE_SUPABASE_URL 
  ? createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY) 
  : null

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
    const {data} = await supabase.from('partidos').select('*').order('id',{ascending:false})
    if(data) setPartidos(data)
  }
  useEffect(()=>{cargar()},[])

  const publicar= async()=>{
    if(!form.lugar||!form.hora) return alert("Falta cancha y hora")
    if(!form.whatsapp) return alert("Falta tu WhatsApp")
    if(supabase){
      await supabase.from('partidos').insert([form])
    }else{
      setPartidos([{id:Date.now(), ...form}, ...partidos])
    }
    setForm({zona:"",lugar:"",hora:"",falta:"1", whatsapp:""})
    alert("¡Publicado!")
    cargar()
  }

  const irAJugar=(p)=>{
    alert(`¡Listo! Te sumaste a ${p.lugar} a las ${p.hora}hs`)
    window.open(`https://wa.me/54${p.whatsapp}?text=Me sumo a ${p.lugar} ${p.hora}hs - JUGUEMOS YA`, '_blank')
  }

  const bajarme= async(id)=>{
    if(!confirm("¿Te querés bajar?")) return
    if(supabase) await supabase.from('partidos').delete().eq('id',id)
    alert("Te bajaste")
    cargar()
  }

  return(
    <div className="bg-[#fafafa] min-h-screen flex justify-center">
      <div className="w-full max-w-[480px] bg-white min-h-screen p-7">
        <h1 className="font-black text-[24px] text-[#1e293b]">JUGUEMOS YA - TUCUMAN</h1>
        <p className="text-[#64748b] text-[14px] mt-1">Conectá jugadores que les falta uno</p>
        
        <div className="mt-7 grid gap-3">
          <input className="w-full border border-slate-200 rounded-xl px-4 py-3.5 text-[14px] placeholder:text-slate-400 outline-none" placeholder="Zona Ej: Yerba Buena" value={form.zona} onChange={e=>setForm({...form,zona:e.target.value})}/>
          <input className="w-full border border-slate-200 rounded-xl px-4 py-3.5 text-[14px] placeholder:text-slate-400 outline-none" placeholder="Cancha Ej: La Usina" value={form.lugar} onChange={e=>setForm({...form,lugar:e.target.value})}/>
          <input className="w-full border border-slate-200 rounded-xl px-4 py-3.5 text-[14px] outline-none" type="time" value={form.hora} onChange={e=>setForm({...form,hora:e.target.value})}/>
          <select className="w-full border border-slate-200 rounded-xl px-4 py-3.5 text-[14px] bg-white" value={form.falta} onChange={e=>setForm({...form,falta:e.target.value})}>
            <option value="1">Falta 1 jugador</option>
            <option value="2">Faltan 2</option>
            <option value="3">Faltan 3</option>
            <option value="4">Faltan 4</option>
            <option value="5">Faltan 5</option>
            <option value="6">Faltan 6</option>
            <option value="7">Faltan 7</option>
            <option value="8">Faltan 8</option>
            <option value="9">Faltan 9</option>
          </select>
          <input className="w-full border border-slate-200 rounded-xl px-4 py-3.5 text-[14px] placeholder:text-slate-400 outline-none" placeholder="Tu WhatsApp 381..." value={form.whatsapp} onChange={e=>setForm({...form,whatsapp:e.target.value})}/>
          <button onClick={publicar} className="w-full bg-[#1e3a8a] hover:bg-[#1e2f6a] text-white py-3.5 rounded-xl font-bold text-[15px] mt-2">Publicar</button>
        </div>

        <div className="mt-10">
          <p className="text-[14px] text-slate-600 mb-4">Partidos de hoy</p>
          {partidos.map(p=>(
            <div key={p.id} className="flex justify-between items-start py-4 border-b border-slate-100">
              <div>
                <p className="font-bold text-[14px] text-slate-800">{p.lugar}</p>
                <p className="text-[12px] text-slate-500 mt-0.5">{p.zona} - {p.hora}hs - Faltan {p.falta}</p>
                <div className="flex gap-2 mt-2">
                  <button onClick={()=>irAJugar(p)} className="text-[11px] font-bold text-emerald-600">Ir a jugar</button>
                  <span className="text-slate-300">|</span>
                  <button onClick={()=>bajarme(p.id)} className="text-[11px] font-bold text-red-500">Bajarme</button>
                </div>
              </div>
              <button onClick={()=>irAJugar(p)} className="bg-[#5eead4] text-white text-[12px] font-bold px-3.5 py-1.5 rounded-lg">WhatsApp</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}