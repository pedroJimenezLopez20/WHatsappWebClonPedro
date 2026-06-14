function TarjetaContacto({ contacto, activo, onSeleccionar }) {
  return (
    <div
      onClick={() => onSeleccionar(contacto)}
      className={`flex items-center px-3 py-3 cursor-pointer border-b border-gray-100 hover:bg-gray-100 ${activo ? 'bg-gray-100' : ''}`}
    >
      <img
        src={contacto.avatar}
        alt={contacto.nombre}
        className="w-12 h-12 rounded-full object-cover mr-3 shrink-0"
      />
      <div className="flex-1 min-w-0">
        <div className="flex justify-between">
          <span className="font-medium text-[#111b21] text-sm">{contacto.nombre}</span>
          <span className="text-xs text-[#667781]">{contacto.hora}</span>
        </div>
        <p className="text-sm text-[#667781] truncate">{contacto.ultimo}</p>
      </div>
    </div>
  )
}

export default TarjetaContacto
