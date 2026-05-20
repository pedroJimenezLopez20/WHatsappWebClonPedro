
function AnimatedButton({ label }) {
  return (
    <button className="bg-blue-500 text-white px-4 py-2 rounded
                       hover:bg-blue-600 hover:scale-105
                       transition-all duration-300">
      {label}
    </button>
  );
}
export default AnimatedButton;
