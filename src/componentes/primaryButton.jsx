function PrimaryButton({ label }) {
  return (
    // Añadimos fondo azul, texto blanco, padding y bordes redondeados
    <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
      {label}
    </button>
  );
}
export default PrimaryButton;
