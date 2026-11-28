import { useState, useEffect } from 'react'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://hvufwmozkrgcvkkohwea.supabase.co' 
const supabaseKey = "sb_publishable_C94a9y8xnmlgX8p7Sbd6Uw_2hCUXeR8"
const supabase = createClient(supabaseUrl, supabaseKey)

function App() {
  const [jugadores, setJugadores] = useState([])
  const [form, setForm] = useState({ posicion: 'Delantero', genero: 'Masculino', telefono: '', direccion: '', cancha: '', fecha: '', hora: '', cantidad: '1', descripcion: '' })
  const [promptInstalar, setPromptInstalar] = useState(null)

  const cargar = async () => {
    const { data } = await supabase.from('jugadores').select('*').order('created_at', { ascending: false })
    if (data) setJugadores(data)
  }

  useEffect(() => { 
    cargar() 
    // PWA - registra el sw y escucha el evento de instalar
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(()=>{})
    }
    const handler = (e) => {
      e.preventDefault()
      setPromptInstalar(e)
    }
    window.addEventListener('beforeinstallprompt', handler)
    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [])

  const instalar = async () => {
    if (promptInstalar) {
      promptInstalar.prompt()
      await promptInstalar.userChoice
      setPromptInstalar(null)
    } else {
      alert("Ya podés instalarla: Menú de Chrome (3 puntitos) → Instalar app")
    }
  }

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
    const { data, error } = await supabase.from('jugadores').insert([{
      posicion: form.posicion, genero: form.genero, telefono: form.telefono, direccion: form.direccion,
      cancha: form.cancha, fecha: form.fecha || null, hora: form.hora,
      cantidad: parseInt(form.cantidad), anotados: 0, descripcion: form.descripcion
    }]).select().single()
    if (error) { alert('Error al guardar: ' + error.message); return }
    if (data) setJugadores([data, ...jugadores])
    setForm({ posicion: 'Delantero', genero: 'Masculino', telefono: '', direccion: '', cancha: '', fecha: '', hora: '', cantidad: '1', descripcion: '' })
  }

  const voy = async (j) => {
    const faltan = j.cantidad - (j.anotados || 0)
    if (faltan <= 0) return
    const nuevoAnotados = (j.anotados || 0) + 1
    setJugadores(jugadores.map(x => x.id === j.id ? { ...x, anotados: nuevoAnotados } : x))
    await supabase.from('jugadores').update({ anotados: nuevoAnotados }).eq('id', j.id)
  }

  const noVoy = async (j) => {
    if ((j.anotados || 0) <= 0) return
    const nuevoAnotados = j.anotados - 1
    setJugadores(jugadores.map(x => x.id === j.id ? { ...x, anotados: nuevoAnotados } : x))
    await supabase.from('jugadores').update({ anotados: nuevoAnotados }).eq('id', j.id)
  }

  const eliminar = async (id) => {
    setJugadores(jugadores.filter(j => j.id !== id))
    await supabase.from('jugadores').delete().eq('id', id)
  }

  const formatearFecha = (fecha) => {
    if (!fecha) return ''
    const [anio, mes, dia] = fecha.split('-')
    return `${dia}-${mes}-${anio}`
  }

  const s = { padding: '12px', borderRadius: '10px', border: '1px solid #bae6fd', background: 'white' }

  return (
    <div style={{ minHeight: '100vh', background: '#e0f2fe', padding: '20px', fontFamily: 'system-ui' }}>
      <div style={{ maxWidth: '650px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', color: '#0369a1', fontWeight: '800' }}>Futbol Ya - Tucumán</h1>
        
        <button onClick={instalar} style={{ width: '100%', padding: '14px', background: '#15803d', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 'bold', fontSize: '16px', marginTop: '10px', marginBottom: '10px' }}>
          📲 INSTALAR APP FUTBOLYA
        </button>

        <form onSubmit={agregar} style={{ background: 'white', padding: '22px', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '10px', border: '2px solid #bae6fd', marginTop: '10px' }}>
          <select name="posicion" value={form.posicion} onChange={handleChange} style={s}><option>Delantero</option><option>Mediocampista</option><option>Defensa</option><option>Arquero</option></select>
          <select name="genero" value={form.genero} onChange={handleChange} style={{ ...s, fontWeight: 'bold' }}><option>Masculino</option><option>Femenino</option><option>Mixto</option></select>
          <input name="telefono" value={form.telefono} onChange={handleChange} placeholder="Teléfono" style={s} />
          <input name="direccion" value={form.direccion} onChange={handleChange} placeholder="Dirección" style={s} />
          <input name="cancha" value={form.cancha} onChange={handleChange} placeholder="Cancha" style={s} />
          <input name="fecha" type="date" value={form.fecha} onChange={handleChange} style={s} />
          <input name="hora" value={form.hora} onChange={handleChange} placeholder="Hora" style={s} />
          <textarea name="descripcion" value={form.descripcion} onChange={handleChange} placeholder="Descripción del partido - ej: Partido tranqui, llevar camiseta blanca, se paga $2000 cada uno..." style={{ ...s, minHeight: '80px', resize: 'vertical' }} />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', borderRadius: '10px', border: '1px solid #bae6fd', background: 'white' }}>
            <span style={{ fontSize: '14px' }}>Faltan (1-9):</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button type="button" onClick={() => { let n = parseInt(form.cantidad) - 1; if (n < 1) n = 1; setForm({ ...form, cantidad: n.toString() }) }} style={{ width: '36px', height: '36px', borderRadius: '50%', border: 'none', background: '#0ea5e9', color: 'white', fontWeight: 'bold' }}>-</button>
              <b style={{ width: '20px', textAlign: 'center', color: '#0369a1' }}>{form.cantidad}</b>
              <button type="button" onClick={() => { let n = parseInt(form.cantidad) + 1; if (n > 9) n = 9; setForm({ ...form, cantidad: n.toString() }) }} style={{ width: '36px', height: '36px', borderRadius: '50%', border: 'none', background: '#0ea5e9', color: 'white', fontWeight: 'bold' }}>+</button>
            </div>
          </div>
          <button type="submit" style={{ padding: '14px', background: '#0ea5e9', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 'bold' }}>Buscar Jugador</button>
        </form>

        <div style={{ marginTop: '20px' }}>
          {jugadores.map(j => {
            const anotados = j.anotados || 0
            const faltan = j.cantidad - anotados
            const completo = faltan <= 0
            return (
              <div key={j.id} style={{ background: completo ? '#dcfce7' : 'white', padding: '16px', borderRadius: '16px', marginBottom: '12px', border: `2px solid ${completo ? '#86efac' : '#bae6fd'}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div style={{ fontSize: '14px', lineHeight: '1.5' }}>
                    <b style={{ fontSize: '16px', color: '#0369a1' }}>{j.posicion} {j.genero ? `- ${j.genero}` : ''} - {j.cancha}</b><br/>
                    📍 {j.direccion} | 📅 {formatearFecha(j.fecha)} ⏰ {j.hora}<br/>
                    Tel: {j.telefono} <a href={`https://wa.me/54${j.telefono.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" style={{ marginLeft: '6px', textDecoration: 'none' }}>📱</a>
                    {j.descripcion && <><br/><span style={{ background: '#f0f9ff', padding: '6px 8px', borderRadius: '6px', display: 'inline-block', marginTop: '6px' }}>📝 {j.descripcion}</span></>}
                  </div>
                  <button onClick={() => eliminar(j.id)} style={{ background: '#e2e8f0', border: 'none', padding: '5px 10px', borderRadius: '6px', height: 'fit-content' }}>X</button>
                </div>
                <div style={{ marginTop: '10px', padding: '10px', background: completo ? '#bbf7d0' : '#f0f9ff', borderRadius: '10px', textAlign: 'center', fontWeight: '900', color: completo ? '#166534' : '#0369a1' }}>
                  {completo ? '🔒 CUPO COMPLETADO' : `FALTAN ${faltan} DE ${j.cantidad} - VAN ${anotados}`}
                </div>
                <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
                  <button onClick={() => voy(j)} disabled={completo} style={{ flex: 1, padding: '12px', background: completo ? '#9ca3af' : '#0ea5e9', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 'bold' }}>
                    {completo ? 'CUPO COMPLETADO' : '✅ VOY'}
                  </button>
                  <button onClick={() => noVoy(j)} disabled={anotados === 0} style={{ flex: 1, padding: '12px', background: 'white', color: '#ef4444', border: '2px solid #fecaca', borderRadius: '10px', fontWeight: 'bold', opacity: anotados === 0 ? 0.4 : 1 }}>
                    ❌ NO VOY
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {/* BANNER PUBLICIDAD - NO ROMPE NADA */}
        <div style={{ marginTop: '20px', padding: '16px', background: 'white', textAlign: 'center', borderRadius: '16px', border: '2px dashed #bae6fd' }}>
          <p style={{ margin: 0, fontSize: '11px', color: '#94a3b8', letterSpacing: '2px' }}>PUBLICIDAD</p>
          <p style={{ margin: '8px 0 4px', fontWeight: '800', color: '#0369a1', fontSize: '16px' }}>¿Tu negocio acá?</p>
          <p style={{ margin: 0, fontSize: '13px', color: '#475569' }}>Canchas, deportes, bebidas. Anunciá en Futbol Ya Tucumán</p>
          <a href="https://wa.me/5493816298421?text=Hola!%20Vi%20el%20banner%20en%20FutbolYa%20y%20quiero%20anunciar%20mi%20negocio%20en%20la%20web" target="_blank" rel="noopener noreferrer" style={{display: 'inline-block', marginTop: '10px', background: '#0369a1', color: 'white', padding: '8px 16px', borderRadius: '20px', fontSize: '12px', fontWeight: '700', textDecoration: 'none'}}>Quiero anunciar</a>
          
        </div>

      </div>
    </div>
  )
}
export default App