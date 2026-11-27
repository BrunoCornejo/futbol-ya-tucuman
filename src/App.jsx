import { useState, useEffect } from 'react'
import { createClient } from '@supabase/supabase-js'

// PEGA ACA TU URL Y TU KEY DE SUPABASE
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
    <div className="min-h-screen bg-green-50 p-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-6 text-green-700">Futbol Ya - Tucumán</h1>

        <form onSubmit={agregarJugador} className="bg-white p-4 rounded-lg shadow mb-6">
          <input type="text" placeholder="Nombre del jugador" value={nombre} onChange={(e) => setNombre(e.target.value)} className="w-full p-2 border rounded mb-2" />
          <select value={posicion} onChange={(e) => setPosicion(e.target.value)} className="w-full p-2 border rounded mb-2">
            <option>Delantero</option>
            <option>Mediocampista</option>
            <option>Defensa</option>
            <option>Arquero</option>
          </select>
          <input type="text" placeholder="Teléfono (opcional)" value={telefono} onChange={(e) => setTelefono(e.target.value)} className="w-full p-2 border rounded mb-2" />
          <button type="submit" className="w-full bg-green-600 text-white p-2 rounded font-bold">Agregar Jugador</button>
        </form>

        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="font-bold mb-3">Jugadores ({jugadores.length})</h2>
          {cargando ? <p>Cargando...</p> : jugadores.length === 0 ? <p>No hay jugadores todavía.</p> : jugadores.map((j) => (
            <div key={j.id} className="flex justify-between items-center border-b py-2">
              <div>
                <p className="font-bold">{j.nombre}</p>
                <p className="text-sm text-gray-500">{j.posicion} - {j.telefono}</p>
              </div>
              <button onClick={() => eliminarJugador(j.id)} className="bg-red-500 text-white px-3 py-1 rounded text-sm">Eliminar</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App