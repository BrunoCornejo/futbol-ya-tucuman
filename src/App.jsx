import { useState, useEffect } from 'react'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://hvufwmozkrgcvkkohwea.supabase.co'
const supabaseKey = 'sb_publishable_C94a9y8xnmlgX8p7Sbd6Uw_2hCUXeR8'
const supabase = createClient(supabaseUrl, supabaseKey)

export default function App() {
  const [jugadores, setJugadores] = useState([])
  const [nombre, setNombre] = useState('')
  const [telefono, setTelefono] = useState('')
  const [cantidad, setCantidad] = useState(1)

  useEffect(() => { cargarJugadores() }, [])

  const cargarJugadores = async () => {
    const { data } = await supabase.from('jugadores').select('*').order('id', { ascending: false })
    if (data) setJugadores(data)
  }

  const cambiarCantidad = (delta) => {
    setCantidad(prev => {
      let nueva = prev + delta
      if (nueva < 1) nueva = 1
      if (nueva > 9) nueva = 9
      return nueva
    })
  }

  const handleCantidadInput = (e) => {
    let val = parseInt(e.target.value) || 1
    if (val < 1) val = 1
    if (val > 9) val = 9
    setCantidad(val)
  }

  const agregarJugador = async () => {
    if (!nombre || !telefono) return
    await supabase.from('jugadores').insert([{ nombre, telefono, cantidad, estado: 'voy' }])
    setNombre(''); setTelefono(''); setCantidad(1)
    cargarJugadores()
  }

  const cambiarEstado = async (id, nuevoEstado) => {
    await supabase.from('jugadores').update({ estado: nuevoEstado }).eq('id', id)
    cargarJugadores()
  }

  return (
    <div style={{ backgroundColor: '#e0f2fe', minHeight: '100vh', padding: '20px', fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center', color: '#0ea5e9', fontWeight: 'bold' }}>Futbol Ya - Tucumán</h1>

      <div style={{ backgroundColor: 'white', padding: '15px', borderRadius: '12px', border: '2px solid #0ea5e9', marginBottom: '20px' }}>
        <input placeholder="Nombre" value={nombre} onChange={e => setNombre(e.target.value)} style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '8px', border: '1px solid #ccc' }} />
        <input placeholder="WhatsApp" value={telefono} onChange={e => setTelefono(e.target.value)} style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '8px', border: '1px solid #ccc' }} />
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
          <label>Cantidad:</label>
          <button onClick={() => cambiarCantidad(-1)} style={{ backgroundColor: '#0ea5e9', color: 'white', border: 'none', borderRadius: '50%', width: '35px', height: '35px', cursor: 'pointer', fontWeight: 'bold' }}>-</button>
          <input type="number" min="1" max="9" value={cantidad} onChange={handleCantidadInput} style={{ width: '60px', textAlign: 'center', padding: '8px', borderRadius: '8px', border: '1px solid #ccc' }} />
          <button onClick={() => cambiarCantidad(1)} style={{ backgroundColor: '#0ea5e9', color: 'white', border: 'none', borderRadius: '50%', width: '35px', height: '35px', cursor: 'pointer', fontWeight: 'bold' }}>+</button>
        </div>

        <button onClick={agregarJugador} style={{ width: '100%', backgroundColor: '#0ea5e9', color: 'white', border: 'none', padding: '12px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Agregar Jugador</button>
      </div>

      {jugadores.map(j => (
        <div key={j.id} style={{ backgroundColor: 'white', padding: '12px', borderRadius: '12px', border: '2px solid #0ea5e9', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <strong>{j.nombre}</strong> - Faltan {j.cantidad}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
              <span>{j.telefono}</span>
              <a href={`https://wa.me/54${j.telefono.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" style={{ backgroundColor: '#25D366', width: '26px', height: '26px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', color: 'white', fontSize: '14px' }}>
                W
              </a>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '5px' }}>
            <button onClick={() => cambiarEstado(j.id, 'voy')} style={{ backgroundColor: '#0ea5e9', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '8px', cursor: 'pointer' }}>✅ VOY</button>
            <button onClick={() => cambiarEstado(j.id, 'no_voy')} style={{ backgroundColor: '#0ea5e9', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '8px', cursor: 'pointer' }}>❌ NO VOY</button>
          </div>
        </div>
      ))}
    </div>
  )
}