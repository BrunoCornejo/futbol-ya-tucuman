import { useState, useEffect } from 'react'

function App() {
  const [form, setForm] = useState({ zona: "", lugar: "", hora: "", falta: "1", whatsapp: "" })
  
  const [partidos, setPartidos] = useState(() => {
    const guardado = localStorage.getItem('juguemosya_partidos_v2')
    if (guardado) {
      try { return JSON.parse(guardado) } catch { return [] }
    }
    return [
      { id: 1, lugar: "La Morocha", zona: "Av. Perón", hora: "20:00", falta: "3", whatsapp: "381" }
    ]
  })

  // Guardar siempre
  useEffect(() => {
    localStorage.setItem('juguemosya_partidos_v2', JSON.stringify(partidos))
  }, [partidos])

  // Borrar automático después de la hora del partido
  useEffect(() => {
    const chequearVencidos = () => {
      const ahora = new Date()
      const horaActual = ahora.getHours() * 60 + ahora.getMinutes()
      
      const vigentes = partidos.filter(p => {
        if (!p.hora || !p.hora.includes(':')) return true
        const [h, m] = p.hora.split(':').map(Number)
        const horaPartido = h * 60 + m
        // Se borra 30 min después de la hora del partido
        return horaActual < horaPartido + 30
      })

      if (vigentes.length !== partidos.length) {
        setPartidos(vigentes)
      }
    }

    chequearVencidos()
    const intervalo = setInterval(chequearVencidos, 60000) // chequea cada 1 min
    return () => clearInterval(intervalo)
  }, [partidos])

  const publicar = () => {
    if (!form.zona || !form.lugar || !form.hora) return alert("Completá zona, lugar y hora")
    setPartidos([{ id: Date.now(), ...form }, ...partidos])
    setForm({ zona: "", lugar: "", hora: "", falta: "1", whatsapp: "" })
  }

  const anotarse = (id) => {
    setPartidos(partidos.map(p => p.id === id ? { ...p, falta: Math.max(0, parseInt(p.falta) - 1).toString() } : p))
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: 'Inter, system-ui, -apple-system, sans-serif', color: '#0f172a' }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@600;700;800&display=swap');`}</style>
      
      <div style={{ background: 'white', borderBottom: '1px solid #e2e8f0', padding: '16px 20px', position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: '520px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg,#0ea5e9,#2563eb)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800 }}>J</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '16px', letterSpacing: '-0.02em' }}>JUGUEMOS YA</div>
              <div style={{ fontSize: '11px', color: '#64748b', marginTop: '-2px', fontWeight: 600, letterSpacing: '0.05em' }}>TUCUMÁN • EN VIVO</div>
            </div>
          </div>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 0 4px #dcfce7' }}></div>
        </div>
      </div>

      <div style={{ maxWidth: '520px', margin: '0 auto', padding: '24px 20px 60px' }}>
        
        <div style={{ background: 'white', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: '0 10px 30px -10px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
          <div style={{ padding: '20px 22px', borderBottom: '1px solid #f1f5f9' }}>
            <h2 style={{ margin: 0, fontSize: '17px', fontWeight: 800, letterSpacing: '-0.02em' }}>Publicar partido</h2>
            <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#64748b' }}>Queda guardado y se borra solo después de jugarse</p>
          </div>

          <div style={{ padding: '18px 22px', display: 'grid', gap: '14px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Zona</label>
                <input value={form.zona} onChange={e=>setForm({...form, zona:e.target.value})} placeholder="Yerba Buena" style={{ width: '100%', marginTop: '6px', padding: '12px 14px', borderRadius: '12px', border: '1.5px solid #e2e8f0', background: '#f8fafc', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
              </div>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Hora</label>
                <input type="time" value={form.hora} onChange={e=>setForm({...form, hora:e.target.value})} style={{ width: '100%', marginTop: '6px', padding: '12px 14px', borderRadius: '12px', border: '1.5px solid #e2e8f0', background: '#f8fafc', fontSize: '14px', boxSizing: 'border-box' }} />
              </div>
            </div>

            <div>
              <label style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Cancha / Lugar</label>
              <input value={form.lugar} onChange={e=>setForm({...form, lugar:e.target.value})} placeholder="Ej: La Usina, El Corte" style={{ width: '100%', marginTop: '6px', padding: '12px 14px', borderRadius: '12px', border: '1.5px solid #e2e8f0', background: '#f8fafc', fontSize: '14px', boxSizing: 'border-box' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', letterSpacing: '0.05em', textTransform: 'uppercase' }}>¿Cuántos faltan?</label>
                <select value={form.falta} onChange={e=>setForm({...form, falta:e.target.value})} style={{ width: '100%', marginTop: '6px', padding: '12px 14px', borderRadius: '12px', border: '1.5px solid #e2e8f0', background: 'white', fontSize: '14px', fontWeight: 600, boxSizing: 'border-box' }}>
                  <option value="1">Falta 1</option>
                  <option value="2">Faltan 2</option>
                  <option value="3">Faltan 3</option>
                  <option value="4">Faltan 4</option>
                  <option value="5">Faltan 5+</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', letterSpacing: '0.05em', textTransform: 'uppercase' }}>WhatsApp</label>
                <input value={form.whatsapp} onChange={e=>setForm({...form, whatsapp:e.target.value})} placeholder="381..." style={{ width: '100%', marginTop: '6px', padding: '12px 14px', borderRadius: '12px', border: '1.5px solid #e2e8f0', background: '#f8fafc', fontSize: '14px', boxSizing: 'border-box' }} />
              </div>
            </div>

            <button onClick={publicar} style={{ marginTop: '4px', width: '100%', padding: '14px', borderRadius: '12px', border: 'none', background: '#0f172a', color: 'white', fontSize: '14px', fontWeight: 700, letterSpacing: '0.02em', cursor: 'pointer', boxShadow: '0 8px 20px -8px #0f172a' }}>
              Publicar Partido →
            </button>
          </div>
        </div>

        <div style={{ marginTop: '28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 800, letterSpacing: '-0.01em' }}>Partidos hoy</h3>
            <span style={{ fontSize: '12px', background: '#f1f5f9', padding: '4px 10px', borderRadius: '20px', fontWeight: 600, color: '#475569' }}>{partidos.length} activos</span>
          </div>

          {partidos.map(p => {
            const faltaNum = parseInt(p.falta)
            const completo = faltaNum === 0
            return (
              <div key={p.id} style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '16px', marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '15px', letterSpacing: '-0.01em', textTransform: 'capitalize' }}>{p.lugar}</div>
                    <div style={{ fontSize: '13px', color: '#64748b', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span>📍 {p.zona}</span> <span style={{ width: '3px', height: '3px', background: '#cbd5e1', borderRadius: '50%' }}></span> <span>🕒 {p.hora}hs</span>
                    </div>
                  </div>
                  <div style={{ background: completo ? '#f0fdf4' : '#f0f9ff', color: completo ? '#15803d' : '#0284c7', border: `1px solid ${completo ? '#bbf7d0' : '#bae6fd'}`, padding: '5px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 800 }}>
                    {completo ? '✓ Completo' : `Faltan ${p.falta}`}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
                  <button onClick={()=>anotarse(p.id)} disabled={completo} style={{ flex: 1, padding: '11px', borderRadius: '11px', border: 'none', background: completo ? '#f1f5f9' : '#0ea5e9', color: completo ? '#94a3b8' : 'white', fontWeight: 700, fontSize: '13px', cursor: completo ? 'not-allowed' : 'pointer' }}>
                    {completo ? 'Equipo completo' : 'Me anoto para jugar'}
                  </button>
                  {p.whatsapp && (
                    <a href={`https://wa.me/549${p.whatsapp}`} target="_blank" style={{ padding: '11px 16px', borderRadius: '11px', background: '#f8fafc', border: '1px solid #e2e8f0', color: '#0f172a', textDecoration: 'none', fontWeight: 700, fontSize: '13px' }}>WhatsApp</a>
                  )}
                </div>
              </div>
            )
          })}
          {partidos.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: '#94a3b8', fontSize: '14px' }}>No hay partidos activos. ¡Publicá el primero!</div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App