import { useState, useEffect } from 'react'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://TU_PROYECTO.supabase.co'
const supabaseKey = 'TU_ANON_KEY_AQUI'
const supabase = createClient(supabaseUrl, supabaseKey)

function App() {
  const [jugadores, setJugadores] = useState([])
  const [form, setForm] = useState({ posicion: 'Delantero', telefono: '', direccion: '', cancha: '', fecha: '', hora: '', cantidad: '1' })
  const [cargando, setCargando] = useState(true)

  const cargar = async () => {
    setCargando(true)
    const { data } = await supabase.from('jugadores').select('*').order('created_at', { ascending: false })
    if (data) setJugadores(data)
    setCargando(false)
  }
  useEffect(() => { cargar() }, [])

  const handleChange = (e) => {
    let { name, value } = e.target
    if (name === 'cantidad') {
      let num = parseInt(value)
      if (isNaN(num)) { value = '' } 
      else {
        if (num < 1) num = 1
        if (num > 9) num = 9
        value = num.toString()
      }
    }
    setForm({ ...form, [name]: value })
  }

  const agregar = async (e) => {
    e.preventDefault()
    const cantidadNum = parseInt(form.cantidad)
    if (!cantidadNum || cantidadNum < 1 || cantidadNum > 9) {
      alert('La cantidad debe ser entre 1 y 9')
      return
    }
    
    const { error } = await supabase.from('jugadores').insert([{
      posicion: form.posicion,
      telefono: form.telefono,
      direccion: form.direccion,
      cancha: form.cancha,
      fecha: form.fecha || null,
      hora: form.hora,
      cantidad: cantidadNum
    }])

    if (error) {
      alert('Error: ' + error.message)
      console.log(error)
    } else {
      setForm({ posicion: 'Delantero', telefono: '', direccion: '', cancha: '', fecha: '', hora: '', cantidad: '1' })
      cargar()
    }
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
        <form onSubmit={agregar} style={{ background: 'white', padding: '22px', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '10px', border: '2px solid #bae6fd', marginTop: '20px' }}>
          <select name="posicion" value={form.posicion} onChange={handleChange} style={inputStyle}>
            <option>Delantero</option><option>Mediocampista</option><option>Defensa</option><option>Arquero</option>
          </select>
          <input name="telefono" value={form.telefono} onChange={handleChange} placeholder="Teléfono (opcional)" style={inputStyle} />
          <input name="direccion" value={form.direccion} onChange={handleChange} placeholder="Dirección" style={inputStyle} />
          <input name="cancha" value={form.cancha} onChange={handleChange} placeholder="Cancha" style={inputStyle} />
          <input name="fecha" type="date" value={form.fecha} onChange={handleChange} style={inputStyle} />
          <input name="hora" value={form.hora} onChange={handleChange} placeholder="Hora (Ej: 18:00)" style={inputStyle} />
          <input name="cantidad" type="number" min="1" max="9" value={form.cantidad} onChange={handleChange} placeholder="Cantidad (1 a 9)" style={inputStyle} />
          <button type="submit" style={{ padding: '14px', background: '#0ea5e9', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer' }}>Agregar Jugador</button>
        </form>
        <div style={{ background: 'white', padding: '20px', borderRadius: '16px', marginTop: '20px', border: '2px solid #bae6fd' }}>
          <h2 style={{ fontWeight: '800', color: '#0369a1' }}>Jugadores ({jugadores.length}) {cargando && '- Cargando...'}</h2>
          {jugadores.map(j => (
            <div key={j.id} style={{ borderBottom: '1px solid #e0f2fe', padding: '14px 0', display: 'flex', justifyContent: 'space-between' }}>
              <div style={{ fontSize: '14px' }}>
                <b style={{ color: '#0284c7' }}>{j.posicion}</b><br/>
                Tel: {j.telefono}<br/>
                📍 {j.direccion} - {j.cancha}<br/>
                📅 {j.fecha} {j.hora} | Faltan {j.cantidad} jugadores
              </div>
              <button onClick={() => eliminar(j.id)} style={{ background: '#38bdf8', color: 'white', border: 'none', padding: '7px 14px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', height: 'fit-content' }}>Eliminar</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
export default App