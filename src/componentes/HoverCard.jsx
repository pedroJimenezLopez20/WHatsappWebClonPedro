
function HoverCard() {
  return (
    <div className="max-w-sm mx-auto bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition-shadow duration-300">
      <h2 className="text-lg font-bold mb-2">
        Tarjeta interactiva
      </h2>
      <p className="text-sm text-gray-600">
        Cuando el usuario pasa el ratón, la tarjeta debería "realzarse" un
        poco.
      </p>
    </div>
  );
}
export default HoverCard;
