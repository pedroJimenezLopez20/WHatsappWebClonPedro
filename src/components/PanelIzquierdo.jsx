import TarjetaContacto from './TarjetaContacto'

function PanelIzquierdo({ contactos, contactoActivo, onSeleccionar }) {
  return (
    <div className="w-[35%] min-w-[280px] max-w-[420px] flex flex-col bg-white border-r border-[#d1d7db]">

      <div className="bg-[#f0f2f5] px-4 py-3 flex items-center justify-between border-b border-[#d1d7db]">
        <img
          src="https://i.pravatar.cc/150?img=68"
          alt="mi perfil"
          className="w-10 h-10 rounded-full object-cover cursor-pointer"
        />
        <span className="text-[#111b21] font-semibold text-base">Chats</span>
      </div>

      <div className="px-3 py-2 bg-white border-b border-[#d1d7db]">
        <input
          type="text"
          placeholder="Buscar o empezar un chat nuevo"
          className="w-full bg-[#f0f2f5] rounded-lg px-4 py-2 text-sm text-[#111b21] placeholder:text-[#667781] outline-none"
        />
      </div>

      <div className="flex-1 overflow-y-auto">
        {contactos.map((c) => (
          <TarjetaContacto
            key={c.id}
            contacto={c}
            activo={contactoActivo.id === c.id}
            onSeleccionar={onSeleccionar}
          />
        ))}
      </div>

    </div>
  )
}

export default PanelIzquierdo
