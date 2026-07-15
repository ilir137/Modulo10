import axios from "axios";
import { nombresPersonajes, url } from "./motor.helper.js";
import { ponerPersonajesEnPantalla, limpiarPantalla } from "./ui.js";

export const leePersonajes = async (url) => {
    try {
        const respuesta = await axios.get(url);
        return respuesta.data;
    } catch (error) {
        console.error("Error al leer los personajes:", error);
        return [];
    }
}

export const leePersonajePorNombre = async (valor) => {
    // console.log("Valor del input:", valor);
    const resultados = nombresPersonajes.filter(personaje => personaje.toLowerCase().includes(valor.toLowerCase()));
    // console.log(resultados);
    const personajes = [];
    resultados.forEach(async (resultado) => {
        const respuesta = await axios.get(`${url}?nombre_like=${resultado}`);
        personajes.push(respuesta.data[0]);
        // console.log(resultado);
        limpiarPantalla();
        personajes.forEach((personaje) => {
            ponerPersonajesEnPantalla(personaje);
        });
    });
    console.log(personajes);
}

export const inicializar = async () => {
    const personajes = await leePersonajes(url);
    console.log(personajes);
    let numeroPersonajes = personajes.length;
    for(let i = 0; i < numeroPersonajes; i++) {
        const personaje = personajes[i];
        nombresPersonajes.push(personaje.nombre);
        ponerPersonajesEnPantalla(personaje);
    }
    console.log("Nombres de personajes:", nombresPersonajes);
}