import React, { useState } from "react";
import UserForm from "./userform.jsx";
import Greeting from "./greeting.jsx";

function App() {
    const [nombre, setNombre] = useState("");
    const [apellido, setApellido] = useState("");
    const [mostrarSaludo, setMostrarSaludo] = useState(false);

    function manejarCambioNombre(evento) {
        setNombre(evento.target.value);
    }

    function manejarCambioApellido(evento) {
        setApellido(evento.target.value);
    }

    function manejarEnvio(evento) {
        evento.preventDefault();
        setMostrarSaludo(true);
    }

    return (
        <div>
            <h1>Formulario de usuario</h1>

            <UserForm
                nombre={nombre}
                apellido={apellido}
                alCambiarNombre={manejarCambioNombre}
                alCambiarApellido={manejarCambioApellido}
                alEnviar={manejarEnvio}
            />

            {mostrarSaludo && (
                <Greeting nombre={nombre} apellido={apellido} />
            )}
        </div>
    );
}

export default App;
