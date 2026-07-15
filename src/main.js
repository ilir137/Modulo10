import "./style.css";
import { leePersonajes, leePersonajePorNombre, inicializar } from "./motor.js";
import axios from "axios";

document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault(); // Evita que la página se recargue
    leePersonajePorNombre(event.target.value);
});

document.addEventListener("DOMContentLoaded", inicializar());

document.getElementById("nombre").addEventListener("input", function(event) {
    leePersonajePorNombre(event.target.value);
});
