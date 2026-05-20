
function DownloadButton({ icon, label }) {
  return (
    <button className="group flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded">
      <span className="transition-transform duration-300 group-hover:rotate-180">
        <img src={icon} alt="icono" className="w-5 h-5" />
      </span>
      <span className="">
        {label}
      </span>
    </button>
  );
}
export default DownloadButton;
