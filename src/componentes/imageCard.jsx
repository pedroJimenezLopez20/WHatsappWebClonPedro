
function ImageCard() {
    return (
        <div className="max-w-sm mx-auto rounded overflow-hidden border border-gray-200">
            <img
                className="w-full"
                src="https://placehold.co/300x180"
                alt="Ejemplo"
            />
            <div className="text-center px-4 py-3">
                <h3 className="text-lg font-bold mb-1">
                    Título de la imagen
                </h3>
                <p className="text-sm text-gray-600">
                    Breve descripción de la imagen. Debes aplicar spacing y layout
                    adecuados.
                </p>
            </div>
        </div>
    );
}
export default ImageCard;