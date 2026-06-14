import { useState, useEffect } from 'react'
import PanelIzquierdo from './components/PanelIzquierdo'
import PanelDerecho from './components/PanelDerecho'
import { getContactos } from './supabase'

function App() {
  const [contactos, setContactos] = useState([])
  const [contactoActivo, setContactoActivo] = useState(null)

  useEffect(() => {
    getContactos().then(function(datos) {
      setContactos(datos)
      setContactoActivo(datos[0])
    })
  }, [])

  if (contactos.length === 0) {
    return <div className="flex h-screen items-center justify-center bg-[#111b21] text-white">Cargando...</div>
  }

  return (
    <div className="flex h-screen bg-[#111b21]">
      <div className="flex w-full max-w-[1400px] mx-auto shadow-2xl">
        <PanelIzquierdo
          contactos={contactos}
          contactoActivo={contactoActivo}
          onSeleccionar={setContactoActivo}
        />
        <PanelDerecho contacto={contactoActivo} />
      </div>
    </div>
  )
}

export default App
