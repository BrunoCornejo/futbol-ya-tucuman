  const irAJugar=(id)=>{
    setPartidos(prev => prev.map(p=>{
      if(p.id!==id) return p
      if(Number(p.falta)<=0) return p
      return {...p, falta: String(Number(p.falta)-1)}
    }))
    alert("¡Te anotaste para jugar! Se descontó un lugar.")
  }

  const bajarme=(id)=>{
    if(!confirm("¿Seguro te querés bajar?")) return
    setPartidos(prev => prev.map(p=>{
      if(p.id!==id) return p
      if(Number(p.falta)>=9) return p
      return {...p, falta: String(Number(p.falta)+1)}
    }))
    alert("Te bajaste del partido. Se liberó un lugar.")
  }