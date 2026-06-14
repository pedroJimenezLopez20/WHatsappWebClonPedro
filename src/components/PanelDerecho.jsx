import { useState, useEffect, useRef } from 'react'
import BurbujaMensaje from './BurbujaMensaje'
import { getMensajes, postMensaje } from '../supabase'

function PanelDerecho({ contacto }) {
  const [mensajes, setMensajes] = useState([])
  const [texto, setTexto] = useState('')
  const finRef = useRef(null)

  useEffect(() => {
    if (contacto) {
      getMensajes(contacto.id).then(function(datos) {
        setMensajes(datos)
      })
    }
  }, [contacto])

  useEffect(() => {
    if (finRef.current) {
      finRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [mensajes])

  function enviar() {
    if (texto.trim() === '') return
    postMensaje(contacto.id, texto.trim(), true).then(function(nuevos) {
      setMensajes([...mensajes, nuevos[0]])
    })
    setTexto('')
  }

  function handleTecla(e) {
    if (e.key === 'Enter') enviar()
  }

  if (!contacto) return null

  return (
    <div className="flex-1 flex flex-col bg-[#efeae2]">

      <div className="bg-[#f0f2f5] px-4 py-3 flex items-center gap-3 border-b border-[#d1d7db]">
        <img src={contacto.avatar} alt={contacto.nombre} className="w-10 h-10 rounded-full object-cover" />
        <div>
          <p className="font-medium text-[#111b21] text-sm">{contacto.nombre}</p>
          <p className="text-xs text-[#667781]">en línea</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-2">
        {mensajes.map((msg) => (
          <BurbujaMensaje key={msg.id} {...msg} />
        ))}
        <div ref={finRef} />
      </div>

      <div className="bg-[#f0f2f5] px-4 py-3 flex items-center gap-3 border-t border-[#d1d7db]">
        <input
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={handleTecla}
          placeholder="Escribe un mensaje"
          className="flex-1 bg-white rounded-lg px-4 py-2 text-sm text-[#111b21] placeholder:text-[#667781] outline-none"
        />
        <button
          onClick={enviar}
          className="bg-[#008069] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#00a884] transition-colors"
        >
          Enviar
        </button>
      </div>

    </div>
  )
}

export default PanelDerecho
