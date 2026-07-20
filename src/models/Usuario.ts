import { Rol } from "./Rol.js";
import { Estado } from "./Estado.js";


export interface Usuario {
id: number;
nombre: string;
apellido: string;
edad: number;
correo: string;
contraseña: number;
rol: Rol;
estado: Estado;
}


    