import { useState, useEffect } from "react"

export default function InstallButton() {
  const [prompt, setPrompt] = useState(null)

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault()
      setPrompt(e)
    }
    window.addEventListener("beforeinstallprompt", handler)
    return () => window.removeEventListener("beforeinstallprompt", handler)
  }, [])

  const instalar = async () => {
    if (prompt) {
      prompt.prompt()
      await prompt.userChoice
    } else {
      alert("En tu celu: Menu de Chrome (3 puntitos) → Instalar app / Agregar a pantalla de inicio")
    }
  }

  return (
    <button onClick={instalar} style={{width:"100%", background:"#16a34a", color:"white", padding:"16px", borderRadius:"12px", fontWeight:"bold", fontSize:"18px", marginTop:"10px", border:"none"}}>
      📲 INSTALAR APP FUTBOLYA
    </button>
  )
}