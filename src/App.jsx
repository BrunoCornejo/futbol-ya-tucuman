import { useState, useEffect } from 'react'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://TU_PROYECTO.supabase.co'
const supabaseKey = 'TU_ANON_KEY_AQUI'
const supabase = createClient(supabaseUrl, supabaseKey)

function App() {
  const [jugadores, setJugadores] = useState([])
  const [nombre, setNombre] = useState('')
  const [posicion, setPosicion] = useState('Delantero')
  const [telefono, setTelefono] = useState('')
  const [cargando, setCargando] = useState(true)

  const cargarJugadores = async () => {
    setCargando(true)
    const { data } = await supabase.from('jugadores').select('*').order('created_at', { ascending: false })
    if (data) setJugadores(data)
    setCargando(false)
  }

  useEffect(() => { cargarJugadores() }, [])

  const agregarJugador = async (e) => {
    e.preventDefault()
    if (!nombre.trim()) return
    await supabase.from('jugadores').insert([{ nombre, posicion, telefono }])
    setNombre('')
    setTelefono('')
    cargarJugadores()
  }

  const eliminarJugador = async (id) => {
    await supabase.from('jugadores').delete().eq('id', id)
    cargarJugadores()
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f0fdf4', padding: '20px', fontFamily: 'system-ui' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', color: '#15803d', fontSize: '32px', fontWeight: 'bold', marginBottom: '20px' }}>
          Futbol Ya - Tucumán
        </h1>

        <form onSubmit={agregarJugador} style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input type="text" placeholder="Nombre del jugador" value={nombre} onChange={e => setNombre(e.target.value)} style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc' }} />
          <select value={posicion} onChange={e => setPosicion(e.target.value)} style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc' }}>
            <option>Delantero</option>
            <option>Mediocampista</option>
            <option>Defensa</option>
            <option>Arquero</option>
          </select>
          <input type="text" placeholder="Teléfono (opcional)" value={telefono} onChange={e => setTelefono(e.target.value)} style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc' }} />
          <button type="submit" style={{ padding: '12px', background: '#16a34a', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px' }}>
            Agregar Jugador
          </button>
        </form>

        <div style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
          <h2 style={{ fontWeight: 'bold', marginBottom: '15px' }}>Jugadores ({jugadores.length})</h2>
          {cargando ? <p>Cargando...</p> : jugadores.length === 0 ? <p>No hay jugadores todavía.</p> : jugadores.map(j => (
            <div key={j.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', padding: '10px 0' }}>
              <div>
                <div style={{ fontWeight: 'bold' }}>{j.nombre}</div>
                <div style={{ fontSize: '13px', color: '#666' }}>{j.posicion} {j.telefono ? `- ${j.telefono}` : ''}</div>
              </div>
              <button onClick={() => eliminarJugador(j.id)} style={{ background: '#ef4444', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer' }}>
                Eliminar
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App