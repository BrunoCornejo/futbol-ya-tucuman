import { useState, useEffect } from 'react'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://TU_PROYECTO.supabase.co'
const supabaseKey = 'TU_ANON_KEY_AQUI'
const supabase = createClient(supabaseUrl, supabaseKey)

function App() {
  const [jugadores, setJugadores] = useState([])
  const [form, setForm] = useState({ nombre: '', posicion: 'Delantero', telefono: '', whatsapp: '', direccion: '', cancha: '', dia: '', hora: '', cantidad: '' })
  const [cargando, setCargando] = useState(true)

  const cargar = async () => {
    setCargando(true)
    const { data } = await supabase.from('jugadores').select('*').order('created_at', { ascending: false })
    if (data) setJugadores(data)
    setCargando(false)
  }
  useEffect(() => { cargar() }, [])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const agregar = async (e) => {
    e.preventDefault()
    if (!form.nombre.trim()) return
    await supabase.from('jugadores').insert([{ ...form, cantidad: parseInt(form.cantidad) || 0 }])
    setForm({ nombre: '', posicion: 'Delantero', telefono: '', whatsapp: '', direccion: '', cancha: '', dia: '', hora: '', cantidad: '' })
    cargar()
  }

  const eliminar = async (id) => {
    await supabase.from('jugadores').delete().eq('id', id)
    cargar()
  }

  const inputStyle = { padding: '12px', borderRadius: '10px', border: '1px solid #bae6fd', background: 'white' }

  return (
    <div style={{ minHeight: '100vh', background: '#e0f2fe', padding: '20px', fontFamily: 'system-ui' }}>
      <div style={{ maxWidth: '620px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', color: '#0369a1', fontSize: '34px', fontWeight: '800' }}>Futbol Ya - Tucumán</h1>
        <p style={{ textAlign: 'center', color: '#0284c7', marginBottom: '10px' }}>Armá tu picadito</p>

        <form onSubmit={agregar} style={{ background: 'white', padding: '22px', borderRadius: '16px', boxShadow: '0 6px 20px rgba(2,132,199,0.15)', display: 'flex', flexDirection: 'column', gap: '10px', border: '2px solid #bae6fd' }}>
          <input name="nombre" value={form.nombre} onChange={handleChange} placeholder="Nombre del jugador" style={inputStyle} />
          <select name="posicion" value={form.posicion} onChange={handleChange} style={inputStyle}>
            <option>Delantero</option><option>Mediocampista</option><option>Defensa</option><option>Arquero</option>
          </select>
          <input name="telefono" value={form.telefono} onChange={handleChange} placeholder="Teléfono (opcional)" style={inputStyle} />
          <input name="whatsapp" value={form.whatsapp} onChange={handleChange} placeholder="WhatsApp" style={inputStyle} />
          <input name="direccion" value={form.direccion} onChange={handleChange} placeholder="Dirección" style={inputStyle} />
          <input name="cancha" value={form.cancha} onChange={handleChange} placeholder="Cancha" style={inputStyle} />
          <div style={{ display: 'flex', gap: '10px' }}>
            <input name="dia" value={form.dia} onChange={handleChange} placeholder="Día (Ej: Sábado)" style={{ ...inputStyle, flex: 1 }} />
            <input name="hora" value={form.hora} onChange={handleChange} placeholder="Hora (Ej: 18:00)" style={{ ...inputStyle, flex: 1 }} />
          </div>
          <input name="cantidad" type="number" value={form.cantidad} onChange={handleChange} placeholder="Cantidad de jugadores que se necesita" style={inputStyle} />
          <button type="submit" style={{ padding: '14px', background: '#0ea5e9', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px' }}>Agregar Jugador</button>
        </form>

        <div style={{ background: 'white', padding: '20px', borderRadius: '16px', marginTop: '20px', boxShadow: '0 6px 20px rgba(2,132,199,0.15)', border: '2px solid #bae6fd' }}>
          <h2 style={{ fontWeight: '800', color: '#0369a1' }}>Jugadores ({jugadores.length}) {cargando && '- Cargando...'}</h2>
          {!cargando && jugadores.length === 0 && <p style={{ color: '#64748b' }}>No hay jugadores todavía.</p>}
          {jugadores.map(j => (
            <div key={j.id} style={{ borderBottom: '1px solid #e0f2fe', padding: '14px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ fontSize: '14px', lineHeight: '1.5' }}>
                <b style={{ fontSize: '16px', color: '#0c4a6e' }}>{j.nombre}</b> <span style={{ color: '#0284c7' }}>- {j.posicion}</span><br/>
                📱 {j.telefono} | <b>WhatsApp:</b> {j.whatsapp}<br/>
                📍 {j.direccion} - <b>Cancha:</b> {j.cancha}<br/>
                🗓️ <b>{j.dia} {j.hora}</b> | <b style={{ color: '#0ea5e9' }}>Faltan {j.cantidad} jugadores</b>
              </div>
              <button onClick={() => eliminar(j.id)} style={{ background: '#38bdf8', color: 'white', border: 'none', padding: '7px 14px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Eliminar</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
export default App