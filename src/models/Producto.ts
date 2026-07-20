import { Estado } from "./Estado.js";

export interface Producto {
    id: number;
    nombre: string;
    descripcion: string;
    precio: number;
    stock: number;
    categoriaId: number;
    estado: Estado;
}
