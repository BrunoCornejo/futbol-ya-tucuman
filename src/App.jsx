import { useState, useEffect } from 'react'
import { supabase } from './lib/supabase'

function App() {
  const [jugadores, setJugadores] = useState([])
  const [nombre, setNombre] = useState('')
  const [telefono, setTelefono] = useState('')
  const [posicion, setPosicion] = useState('')

  useEffect(() => {
    cargar()
  }, [])

  async function cargar() {
    const { data } = await supabase
      .from('jugadores')
      .select('*')
      .order('created_at', { ascending: false })
    if (data) setJugadores(data)
  }

  async function agregar() {
    if (!nombre) return
    await supabase.from('jugadores').insert([{ nombre, telefono, posicion }])
    setNombre('')
    setTelefono('')
    setPosicion('')
    cargar()
  }

  async function eliminar(id) {
    await supabase.from('jugadores').delete().eq('id', id)
    cargar()
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white p-4">
      <div className="max-w-md mx-auto">
        <h1 className="text-center text-2xl font-bold my-6 text-green-400">
          Futbol Ya - Tucuman
        </h1>

        <div className="bg-white/10 p-4 rounded-xl mb-6">
          <input
            className="w-full p-3 rounded-lg text-black mb-2"
            placeholder="Nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
          <input
            className="w-full p-3 rounded-lg text-black mb-2"
            placeholder="Whatsapp"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
          />
          <input
            className="w-full p-3 rounded-lg text-black mb-2"
            placeholder="Posicion"
            value={posicion}
            onChange={(e) => setPosicion(e.target.value)}
          />
          <button
            className="w-full bg-green-500 p-3 rounded-lg font-bold"
            onClick={agregar}
          >
            + Agregar jugador
          </button>
        </div>

        <div className="space-y-2">
          {jugadores.map((j) => (
            <div
              key={j.id}
              className="bg-white text-black p-4 rounded-xl flex justify-between items-center"
            >
              <div>
                <p className="font-bold">{j.nombre}</p>
                <p className="text-sm text-gray-600">
                  {j.telefono} - {j.posicion}
                </p>
              </div>
              <button
                onClick={() => eliminar(j.id)}
                className="bg-red-500 text-white w-8 h-8 rounded-full"
              >
                X
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App;