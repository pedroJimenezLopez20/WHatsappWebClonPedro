
function ThemedCard() {
return (
<div className="max-w-sm mx-auto p-6 rounded-lg shadow-md border
                bg-white text-gray-900 border-gray-200
                dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700
                dark:shadow-gray-900">
<h2 className="">
Título en modo claro/oscuro
</h2>
<p className="">
Debes usar variantes `dark:` para adaptar los colores al tema.
</p>
</div>
);
}
export default ThemedCard;