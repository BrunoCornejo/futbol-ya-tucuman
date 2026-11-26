"use client";
import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function FutbolYa() {
  const [partidos, setPartidos] = useState([]);
  const [form, setForm] = useState({ avenida: "Av. Perón", morocha: "", fecha: "", hora: "", falta: "Falta 1", whatsapp: "3812948594" });

  const cargar = async () => {
    const { data } = await supabase.from("partidos").select("*").order("fecha", { ascending: true }).order("hora", { ascending: true });
    setPartidos(data || []);
  };

  useEffect(() => { cargar(); }, []);

  const publicar = async () => {
    await supabase.from("partidos").insert([{ 
      avenida: form.avenida, 
      morocha: form.morocha, 
      peron: form.avenida,
      lugar: `${form.avenida} - ${form.morocha}`,
      zona: "Tucuman", barrio: form.morocha,
      fecha: form.fecha, hora: form.hora, 
      falta: form.falta, whatsapp: form.whatsapp 
    }]);
    cargar();
  };

  const eliminar = async (id) => {
    if(!confirm("¿Borrar este partido?")) return;
    await supabase.from("partidos").delete().eq("id", id);
    cargar();
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-2xl font-bold">FUTBOL YA</h1>
      
      <div className="grid gap-2 mt-4 bg-gray-100 p-4 rounded">
        <input placeholder="Av. Perón" value={form.avenida} onChange={e=>setForm({...form, avenida: e.target.value})} className="p-2 border rounded" />
        <input placeholder="Ej: Cancha Morocha" value={form.morocha} onChange={e=>setForm({...form, morocha: e.target.value})} className="p-2 border rounded" />
        <input type="date" value={form.fecha} onChange={e=>setForm({...form, fecha: e.target.value})} className="p-2 border rounded" />
        <input type="time" value={form.hora} onChange={e=>setForm({...form, hora: e.target.value})} className="p-2 border rounded" />
        <select value={form.falta} onChange={e=>setForm({...form, falta: e.target.value})} className="p-2 border rounded">
          <option>Falta 1</option><option>Falta 2</option><option>Equipo completo</option>
        </select>
        <input value={form.whatsapp} onChange={e=>setForm({...form, whatsapp: e.target.value})} className="p-2 border rounded" />
        <button onClick={publicar} className="bg-green-600 text-white p-3 rounded font-bold">PUBLICAR</button>
      </div>

      <div className="mt-6">
        <h2 className="font-bold">Partidos ordenados por hora:</h2>
        {partidos.map(p => (
          <div key={p.id} className="border p-3 rounded mb-2">
            <div className="flex justify-between">
              <div><b>{p.fecha} {p.hora}</b> - {p.morocha || p.lugar}<br/>{p.falta}</div>
              <button onClick={()=>eliminar(p.id)} className="bg-red-600 text-white px-3 py-1 rounded h-8">X</button>
            </div>
            <a href={`https://wa.me/549${p.whatsapp}`} target="_blank" className="bg-green-500 text-white px-3 py-1 rounded mt-2 inline-block">WhatsApp {p.whatsapp}</a>
          </div>
        ))}
      </div>
    </div>
  );
}