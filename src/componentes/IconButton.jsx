
function IconButton({ icon, label }) {
  return (
    <button className="flex items-center gap-2">
      <span>
        <img src={icon} alt="icono" className="w-5 h-5" />
      </span>
      <span>
        {label}
      </span>
    </button>
  );
}
export default IconButton;
