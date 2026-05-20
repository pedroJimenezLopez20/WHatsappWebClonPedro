
const links = ["Inicio", "Blog", "Contacto"];
function Navbar() {
return (
<nav className="flex items-center justify-between px-4 py-2 bg-gray-100">
    <div className="font-bold">
        MiLogo
    </div>
    <ul className="flex gap-4">
        {links.map((link) => (
            <li key={link} className="">
                <a href="#" className="text-sm text-gray-700 hover:text-gray-900">
                    {link}
                </a>
            </li>
        ))}
    </ul>
</nav>
);
}
export default Navbar;