function BurbujaMensaje({ texto, enviado, hora }) {
  return (
    <div className={`flex ${enviado ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[60%] px-3 py-2 rounded-lg shadow-sm text-sm text-[#111b21] ${
          enviado ? 'bg-[#d9fdd3]' : 'bg-white'
        }`}
      >
        <p>{texto}</p>
        <p className="text-[11px] text-[#667781] text-right mt-1">{hora}</p>
      </div>
    </div>
  )
}

export default BurbujaMensaje
