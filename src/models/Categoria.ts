import { Estado } from "./Estado.js";

export interface Categoria {
    id: number;
    nombre: string;
    descripcion: string;
    estado: Estado;
}
