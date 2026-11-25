import { useState, useEffect } from 'react'

function App() {
  const [form, setForm] = useState({
    zona: "",
    lugar: "",
    hora: "",
    falta: "1",
    whatsapp: ""
  })
  const [partidos, setPartidos] = useState([])

  const publicar = () => {
    if (!form.zona || !form.lugar || !form.hora) {
      alert("Completá zona, lugar y hora")
      return
    }
    const nuevo = { id: Date.now(), ...form }
    setPartidos([nuevo, ...partidos])
    setForm({ zona: "", lugar: "", hora: "", falta: "1", whatsapp: "" })
    alert("¡Partido publicado!")
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f0f7ff', fontFamily: 'system-ui' }}>
      {/* HEADER */}
      <div style={{ background: 'linear-gradient(135deg, #0ea5e9, #2563eb)', padding: '20px', color: 'white', textAlign: 'center' }}>
        <h1 style={{ margin: 0, fontSize: '28px', fontWeight: '800' }}>⚽ Juguemos Ya.ar</h1>
        <p style={{ margin: '5px 0 0', opacity: 0.9 }}>Encontrá partido en Tucumán al toque</p>
      </div>

      <div style={{ maxWidth: '480px', margin: '0 auto', padding: '20px' }}>
        {/* FORM CARD */}
        <div style={{ background: 'white', borderRadius: '16px', padding: '20px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <h2 style={{ margin: '0 0 15px', fontSize: '18px', fontWeight: '700' }}>📢 Publicar Partido</h2>
          
          <label style={{ fontSize: '14px', fontWeight: '600', display: 'block', marginTop: '12px' }}>Zona</label>
          <input
            placeholder="Ej: Yerba Buena, Centro..."
            value={form.zona}
            onChange={e => setForm({ ...form, zona: e.target.value })}
            style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #ddd', marginTop: '5px', fontSize: '15px', boxSizing: 'border-box' }}
          />

          <label style={{ fontSize: '14px', fontWeight: '600', display: 'block', marginTop: '12px' }}>Lugar / Cancha</label>
          <input
            placeholder="Ej: La Usina, El Corte..."
            value={form.lugar}
            onChange={e => setForm({ ...form, lugar: e.target.value })}
            style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #ddd', marginTop: '5px', fontSize: '15px', boxSizing: 'border-box' }}
          />

          <label style={{ fontSize: '14px', fontWeight: '600', display: 'block', marginTop: '12px' }}>Horario</label>
          <input
            type="time"
            value={form.hora}
            onChange={e => setForm({ ...form, hora: e.target.value })}
            style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #ddd', marginTop: '5px', fontSize: '15px', boxSizing: 'border-box' }}
          />

          <label style={{ fontSize: '14px', fontWeight: '600', display: 'block', marginTop: '12px' }}>¿Cuántos faltan?</label>
          <select
            value={form.falta}
            onChange={e => setForm({ ...form, falta: e.target.value })}
            style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #ddd', marginTop: '5px', fontSize: '15px', background: 'white', boxSizing: 'border-box' }}
          >
            <option value="1">Falta 1 jugador</option>
            <option value="2">Faltan 2 jugadores</option>
            <option value="3">Faltan 3 jugadores</option>
            <option value="4">Faltan 4 jugadores</option>
            <option value="5">Faltan 5+ jugadores</option>
          </select>

          <label style={{ fontSize: '14px', fontWeight: '600', display: 'block', marginTop: '12px' }}>WhatsApp</label>
          <input
            placeholder="381..."
            value={form.whatsapp}
            onChange={e => setForm({ ...form, whatsapp: e.target.value })}
            style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #ddd', marginTop: '5px', fontSize: '15px', boxSizing: 'border-box' }}
          />

          <button
            onClick={publicar}
            style={{ width: '100%', marginTop: '20px', padding: '14px', borderRadius: '12px', border: 'none', background: 'linear-gradient(135deg, #0ea5e9, #2563eb)', color: 'white', fontSize: '16px', fontWeight: '700', cursor: 'pointer' }}
          >
            Publicar Partido
          </button>
        </div>

        {/* LISTA */}
        <div style={{ marginTop: '25px' }}>
          {partidos.map(p => (
            <div key={p.id} style={{ background: 'white', borderRadius: '14px', padding: '16px', marginBottom: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.06)', borderLeft: '4px solid #0ea5e9' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong>{p.lugar} - {p.zona}</strong>
                <span style={{ background: '#e0f2fe', color: '#0284c7', padding: '4px 10px', borderRadius: '20px', fontSize: '13px', fontWeight: '700' }}>
                  Faltan {p.falta}
                </span>
              </div>
              <div style={{ marginTop: '6px', color: '#555', fontSize: '14px' }}>🕒 {p.hora}hs</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App