import { fichasPersonajes } from "./modelo.js";

export const ponerPersonajesEnPantalla = (personaje) => {
    fichasPersonajes.innerHTML += `
        <div class="divPersonaje">
            <img src="http://localhost:3000/${personaje.imagen}" alt="Personaje">
            <p><b>Nombre:</b> ${personaje.nombre}</p>
            <p><b>Especialidad:</b> ${personaje.especialidad}</p>
            <p><b>Habilidades:</b> ${personaje.habilidades}</p>
        </div>
    `;
}

export const limpiarPantalla = () => {
    fichasPersonajes.innerHTML = "";
}