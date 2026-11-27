import { useState, useEffect } from 'react'
import { createClient } from '@supabase/supabase-js'

// PEGA AQUI TU URL Y TU ANON KEY REAL - ESTO ES LO QUE TE DA EL FAILED TO FETCH
const supabaseUrl = 'https://TU_PROYECTO_REAL.supabase.co' 
const supabaseKey = 'eyJhbGciOi...TU_KEY_ANON_REAL_LARGA'
const supabase = createClient(supabaseUrl, supabaseKey)

function App() {
  const [jugadores, setJugadores] = useState(() => {
    const guardados = localStorage.getItem('jugadores_futbol')
    return guardados ? JSON.parse(guardados) : []
  })
  const [form, setForm] = useState({ posicion: 'Delantero', telefono: '', direccion: '', cancha: '', fecha: '', hora: '', cantidad: '1' })

  useEffect(() => {
    localStorage.setItem('jugadores_futbol', JSON.stringify(jugadores))
  }, [jugadores])

  // Carga inicial de Supabase, si falla no rompe nada
  useEffect(() => {
    const cargarSupabase = async () => {
      try {
        const { data } = await supabase.from('jugadores').select('*').order('created_at', { ascending: false })
        if (data && data.length > 0) setJugadores(data)
      } catch (e) { console.log("Supabase offline, uso local:", e) }
    }
    cargarSupabase()
  }, [])

  const handleChange = (e) => {
    let { name, value } = e.target
    if (name === 'cantidad') {
      let num = parseInt(value) || 1
      if (num < 1) num = 1
      if (num > 9) num = 9
      value = num.toString()
    }
    setForm({ ...form, [name]: value })
  }

  const agregar = async (e) => {
    e.preventDefault()
    const nuevo = {
      id: Date.now(),
      posicion: form.posicion,
      telefono: form.telefono,
      direccion: form.direccion,
      cancha: form.cancha,
      fecha: form.fecha,
      hora: form.hora,
      cantidad: parseInt(form.cantidad)
    }
    
    // 1. SIEMPRE publica en la lista (local)
    const nuevaLista = [nuevo, ...jugadores]
    setJugadores(nuevaLista)
    setForm({ posicion: 'Delantero', telefono: '', direccion: '', cancha: '', fecha: '', hora: '', cantidad: '1' })

    // 2. Intenta guardar en Supabase, si falla no te muestra error
    try {
      const { error } = await supabase.from('jugadores').insert([{
        posicion: nuevo.posicion, telefono: nuevo.telefono, direccion: nuevo.direccion,
        cancha: nuevo.cancha, fecha: nuevo.fecha || null, hora: nuevo.hora, cantidad: nuevo.cantidad
      }])
      if (error) console.log("Error supabase:", error.message)
    } catch (err) { console.log("Failed to fetch - revisa URL/KEY", err) }
  }

  const eliminar = (id) => {
    setJugadores(jugadores.filter(j => j.id !== id))
    supabase.from('jugadores').delete().eq('id', id).then(()=>{})
  }

  const s = { padding: '12px', borderRadius: '10px', border: '1px solid #bae6fd', background: 'white' }

  return (
    <div style={{ minHeight: '100vh', background: '#e0f2fe', padding: '20px', fontFamily: 'system-ui' }}>
      <div style={{ maxWidth: '620px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', color: '#0369a1', fontWeight: '800' }}>Futbol Ya - Tucumán</h1>
        <form onSubmit={agregar} style={{ background: 'white', padding: '22px', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '10px', border: '2px solid #bae6fd', marginTop: '20px' }}>
          <select name="posicion" value={form.posicion} onChange={handleChange} style={s}><option>Delantero</option><option>Mediocampista</option><option>Defensa</option><option>Arquero</option></select>
          <input name="telefono" value={form.telefono} onChange={handleChange} placeholder="Teléfono" style={s} />
          <input name="direccion" value={form.direccion} onChange={handleChange} placeholder="Dirección - ej: avenida peron" style={s} />
          <input name="cancha" value={form.cancha} onChange={handleChange} placeholder="Cancha - ej: la morocha" style={s} />
          <input name="fecha" type="date" value={form.fecha} onChange={handleChange} style={s} />
          <input name="hora" value={form.hora} onChange={handleChange} placeholder="Hora - ej: 20" style={s} />
          <input name="cantidad" type="number" min="1" max="9" value={form.cantidad} onChange={handleChange} style={s} />
          <button type="submit" style={{ padding: '14px', background: '#0ea5e9', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 'bold' }}>Agregar Jugador</button>
        </form>
        <div style={{ background: 'white', padding: '20px', borderRadius: '16px', marginTop: '20px' }}>
          <h2 style={{ fontWeight: '800', color: '#0369a1' }}>Jugadores ({jugadores.length})</h2>
          {jugadores.map(j => (
            <div key={j.id} style={{ borderBottom: '1px solid #e0f2fe', padding: '14px 0', display: 'flex', justifyContent: 'space-between' }}>
              <div style={{ fontSize: '14px' }}><b>{j.posicion}</b><br/>Tel: {j.telefono}<br/>📍 {j.direccion} - {j.cancha}<br/>📅 {j.fecha} {j.hora} | Faltan {j.cantidad}</div>
              <button onClick={() => eliminar(j.id)} style={{ background: '#38bdf8', color: 'white', border: 'none', padding: '7px 14px', borderRadius: '8px', fontWeight: 'bold', height: 'fit-content' }}>Eliminar</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
export default App