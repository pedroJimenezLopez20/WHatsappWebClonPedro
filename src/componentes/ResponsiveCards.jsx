
function ResponsiveCards() {
return (
    <div className="flex flex-col md:flex-row gap-4 p-4">
        <div className="bg-blue-100 rounded p-6 flex-1">
            Elemento 1
        </div>
        <div className="bg-green-100 rounded p-6 flex-1">
            Elemento 2
        </div>
        <div className="bg-red-100 rounded p-6 flex-1">
            Elemento 3
        </div>
    </div>
);
}
export default ResponsiveCards;