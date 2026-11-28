import { useState, useEffect } from "react"

export default function InstallButton() {
  const [prompt, setPrompt] = useState(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault()
      setPrompt(e)
      setShow(true)
    }
    window.addEventListener("beforeinstallprompt", handler)
    return () => window.removeEventListener("beforeinstallprompt", handler)
  }, [])

  const instalar = async () => {
    if (!prompt) return
    prompt.prompt()
    await prompt.userChoice
    setShow(false)
  }

  if (!show) return null

  return (
    <button onClick={instalar} style={{width:"100%", background:"#16a34a", color:"white", padding:"16px", borderRadius:"12px", fontWeight:"bold", fontSize:"18px", marginTop:"10px"}}>
      📲 INSTALAR APP FUTBOLYA
    </button>
  )
}