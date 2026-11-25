import { useState } from 'react'

function App() {
  const [form, setForm] = useState({ zona: "", lugar: "", hora: "", falta: "1", whatsapp: "" })
  const [partidos, setPartidos] = useState([
    { id: 1, lugar: "La Morocha", zona: "Av. Perón", hora: "20:00", falta: "3", whatsapp: "381" }
  ])
  const [misAnotados, setMisAnotados] = useState([]) // guarda en qué partidos estás anotado

  const publicar = () => {
    if (!form.zona || !form.lugar || !form.hora) return alert("Completá zona, lugar y hora")
    setPartidos([{ id: Date.now(), ...form }, ...partidos])
    setForm({ zona: "", lugar: "", hora: "", falta: "1", whatsapp: "" })
  }

  const anotarse = (p) => {
    const yaEstoy = misAnotados.includes(p.id)

    if (yaEstoy) {
      // DARSE DE BAJA
      setMisAnotados(misAnotados.filter(id => id !== p.id))
      setPartidos(partidos.map(part => part.id === p.id ? { ...part, falta: (parseInt(part.falta) + 1).toString() } : part))
      alert(`Te diste de baja de ${p.lugar} ${p.hora}hs. ¡Otro día será!`)
    } else {
      // ANOTARSE
      if (parseInt(p.falta) === 0) return
      setMisAnotados([...misAnotados, p.id])
      setPartidos(partidos.map(part => part.id === p.id ? { ...part, falta: Math.max(0, parseInt(part.falta) - 1).toString() } : part))
      alert(`¡Ya estás anotado! ✅\n\nTe anotaste para jugar en ${p.lugar} - ${p.zona} a las ${p.hora}hs.\n\nTe esperamos en la cancha! ⚽`)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: 'Inter, system-ui, sans-serif', color: '#0f172a' }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@600;700;800&display=swap');`}</style>
      
      <div style={{ background: 'white', borderBottom: '1px solid #e2e8f0', padding: '16px 20px', position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: '520px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg,#0ea5e9,#2563eb)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800 }}>J</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '16px' }}>JUGUEMOS YA</div>
              <div style={{ fontSize: '11px', color: '#64748b', marginTop: '-2px', fontWeight: 600 }}>TUCUMÁN • EN VIVO</div>
            </div>
          </div>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 0 4px #dcfce7' }}></div>
        </div>
      </div>

      <div style={{ maxWidth: '520px', margin: '0 auto', padding: '24px 20px 60px' }}>
        
        <div style={{ background: 'white', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: '0 10px 30px -10px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
          <div style={{ padding: '20px 22px', borderBottom: '1px solid #f1f5f9' }}>
            <h2 style={{ margin: 0, fontSize: '17px', fontWeight: 800 }}>Publicar partido</h2>
            <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#64748b' }}>Se publica al instante en futbol-ya</p>
          </div>
          <div style={{ padding: '18px 22px', display: 'grid', gap: '14px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Zona</label>
                <input value={form.zona} onChange={e=>setForm({...form, zona:e.target.value})} placeholder="Yerba Buena" style={{ width: '100%', marginTop: '6px', padding: '12px 14px', borderRadius: '12px', border: '1.5px solid #e2e8f0', background: '#f8fafc', fontSize: '14px', boxSizing: 'border-box' }} />
              </div>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Hora</label>
                <input type="time" value={form.hora} onChange={e=>setForm({...form, hora:e.target.value})} style={{ width: '100%', marginTop: '6px', padding: '12px 14px', borderRadius: '12px', border: '1.5px solid #e2e8f0', background: '#f8fafc', boxSizing: 'border-box' }} />
              </div>
            </div>
            <div>
              <label style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Cancha / Lugar</label>
              <input value={form.lugar} onChange={e=>setForm({...form, lugar:e.target.value})} placeholder="Ej: La Usina" style={{ width: '100%', marginTop: '6px', padding: '12px 14px', borderRadius: '12px', border: '1.5px solid #e2e8f0', background: '#f8fafc', boxSizing: 'border-box' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>¿Cuántos faltan?</label>
                <select value={form.falta} onChange={e=>setForm({...form, falta:e.target.value})} style={{ width: '100%', marginTop: '6px', padding: '12px 14px', borderRadius: '12px', border: '1.5px solid #e2e8f0', background: 'white', fontWeight: 600, boxSizing: 'border-box' }}>
                  <option value="1">Falta 1</option><option value="2">Faltan 2</option><option value="3">Faltan 3</option><option value="4">Faltan 4</option><option value="5">Faltan 5+</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>WhatsApp</label>
                <input value={form.whatsapp} onChange={e=>setForm({...form, whatsapp:e.target.value})} placeholder="381..." style={{ width: '100%', marginTop: '6px', padding: '12px 14px', borderRadius: '12px', border: '1.5px solid #e2e8f0', background: '#f8fafc', boxSizing: 'border-box' }} />
              </div>
            </div>
            <button onClick={publicar} style={{ marginTop: '4px', width: '100%', padding: '14px', borderRadius: '12px', border: 'none', background: '#0f172a', color: 'white', fontWeight: 700, cursor: 'pointer' }}>Publicar Partido →</button>
          </div>
        </div>

        <div style={{ marginTop: '28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '14px' }}>
            <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 800 }}>Partidos hoy</h3>
            <span style={{ fontSize: '12px', background: '#f1f5f9', padding: '4px 10px', borderRadius: '20px', fontWeight: 600 }}>{partidos.length} activos</span>
          </div>

          {partidos.map(p => {
            const faltaNum = parseInt(p.falta)
            const completo = faltaNum === 0
            const yaEstoy = misAnotados.includes(p.id)
            return (
              <div key={p.id} style={{ background: 'white', borderRadius: '16px', border: yaEstoy ? '1.5px solid #0ea5e9' : '1px solid #e2e8f0', padding: '16px', marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '15px', textTransform: 'capitalize' }}>{p.lugar}</div>
                    <div style={{ fontSize: '13px', color: '#64748b', marginTop: '2px' }}>📍 {p.zona} • 🕒 {p.hora}hs</div>
                  </div>
                  <div style={{ background: completo ? '#f0fdf4' : yaEstoy ? '#0ea5e9' : '#f0f9ff', color: completo ? '#15803d' : yaEstoy ? 'white' : '#0284c7', border: `1px solid ${yaEstoy ? '#0ea5e9' : completo ? '#bbf7d0' : '#bae6fd'}`, padding: '5px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 800, height: 'fit-content' }}>
                    {yaEstoy ? '✓ Estás anotado' : completo ? '✓ Completo' : `Faltan ${p.falta}`}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
                  <button onClick={()=>anotarse(p)} disabled={completo && !yaEstoy} style={{ flex: 1, padding: '11px', borderRadius: '11px', border: yaEstoy ? '1.5px solid #e2e8f0' : 'none', background: yaEstoy ? 'white' : completo ? '#f1f5f9' : '#0ea5e9', color: yaEstoy ? '#0f172a' : completo ? '#94a3b8' : 'white', fontWeight: 700, fontSize: '13px', cursor: 'pointer' }}>
                    {yaEstoy ? '↩️ Darse de baja' : completo ? 'Equipo completo' : 'Me anoto para jugar'}
                  </button>
                  {p.whatsapp && (
                    <a href={`https://wa.me/549${p.whatsapp}`} target="_blank" style={{ padding: '11px 16px', borderRadius: '11px', background: '#f8fafc', border: '1px solid #e2e8f0', color: '#0f172a', textDecoration: 'none', fontWeight: 700, fontSize: '13px' }}>WhatsApp</a>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default App