import { UsuarioRepository } from "../data/UsuarioRepository.js";
import { Usuario } from "../models/Usuario.js";
import { Rol } from "../models/Rol.js";
import { validarCorreo } from "../utils/Validaciones.js";

export interface DatosRegistro {
    nombre: string;
    apellido: string;
    edad: number;
    correo: string;
    contraseña: number;
}

export interface ResultadoAuth {
    ok: boolean;
    mensaje: string;
    usuario?: Usuario;
}

export class AuthServices {
    private repository = new UsuarioRepository();

    // Método para registrar un nuevo usuario
    async registrar(datos: DatosRegistro): Promise<ResultadoAuth> {
        try {
            if (!validarCorreo(datos.correo)) {
                return { ok: false, mensaje: "El correo ingresado no tiene un formato válido." };
            }

            const usuarios = await this.repository.obtenerUsuarios();

            const correoNormalizado = datos.correo.trim().toLowerCase();
            const yaExiste = usuarios.some(u => u.correo.trim().toLowerCase() === correoNormalizado);

            if (yaExiste) {
                return { ok: false, mensaje: "Ya existe un usuario registrado con ese correo." };
            }

            const nuevoId = usuarios.length > 0
                ? Math.max(...usuarios.map(u => u.id)) + 1
                : 1;

            const nuevoUsuario: Usuario = {
                id: nuevoId,
                nombre: datos.nombre,
                apellido: datos.apellido,
                edad: datos.edad,
                correo: datos.correo.trim(),
                contraseña: datos.contraseña,
                rol: Rol.USUARIO,
                estado: "ACTIVO"
            };

            usuarios.push(nuevoUsuario);
            await this.repository.guardarUsuarios(usuarios);

            return { ok: true, mensaje: "Registro exitoso. Ya puedes iniciar sesión.", usuario: nuevoUsuario };

        } catch (error) {
            return { ok: false, mensaje: "Ocurrió un error al registrar el usuario." };
        }
    }

    // Método para iniciar sesión
    async login(correo: string, contraseña: number): Promise<ResultadoAuth> {
        try {
            if (!validarCorreo(correo)) {
                return { ok: false, mensaje: "El correo ingresado no tiene un formato válido." };
            }

            const usuarios = await this.repository.obtenerUsuarios();
            const correoNormalizado = correo.trim().toLowerCase();
            const usuario = usuarios.find(u => u.correo.trim().toLowerCase() === correoNormalizado);

            if (!usuario) {
                return { ok: false, mensaje: "No existe ningún usuario registrado con ese correo." };
            }

            if (usuario.estado !== "ACTIVO") {
                return { ok: false, mensaje: `Tu cuenta está ${usuario.estado.toLowerCase()}. Contacta a un administrador.` };
            }

            if (usuario.contraseña !== contraseña) {
                return { ok: false, mensaje: "Contraseña incorrecta." };
            }

            return { ok: true, mensaje: "Inicio de sesión exitoso.", usuario };

        } catch (error) {
            return { ok: false, mensaje: "Ocurrió un error al iniciar sesión." };
        }
    }
}
