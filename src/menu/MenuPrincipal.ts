import { UsuarioServices } from "../services/UsuarioService.js";
import { rl } from "../utils/Readline.js";
import { Rol } from "../models/Rol.js";
import { Estado } from "../models/Estado.js";
import { Usuario } from "../models/Usuario.js";
import { validarCorreo } from "../utils/Validaciones.js";
import { menuCategoria } from "./MenuCategoria.js";
import { menuProducto } from "./MenuProducto.js";

const service = new UsuarioServices();

export async function menuPrincipal(usuarioActual?: Usuario) {
    let opcion = 0;

    do {

        console.log(`\n| MENU PRINCIPAL${usuarioActual ? ` - Sesión: ${usuarioActual.nombre} (${usuarioActual.rol})` : ""} |`);
        console.log("1. Agregar");
        console.log("2. Listar");
        console.log("3. Buscar");
        console.log("4. Actualizar");
        console.log("5. Eliminar");
        console.log("6. Cerrar sesión");
        console.log("7. Gestionar categorias");
        console.log("8. Gestionar productos");

        opcion = Number(await rl.question("Opcion: "));

        switch (opcion) {
            case 1: {
                const id = Number(await rl.question("ID: "));
                const nombre = await rl.question("Nombre: ");
                const apellido = await rl.question("Apellido: ");
                const edad = Number(await rl.question("Edad: "));
                const correo = await rl.question("Correo: ");

                if (!validarCorreo(correo)) {
                    console.log("El correo ingresado no tiene un formato válido.");
                    break;
                }

                const contrasena = Number(await rl.question("Contraseña: "));
                const rolTexto = await rl.question("Rol (ADMIN/USUARIO): ");
                const estadoTexto = await rl.question("Estado (ACTIVO/INACTIVO/SUSPENDIDO): ");

                await service.agregar({
                    id,
                    nombre,
                    apellido,
                    edad,
                    correo,
                    contraseña: contrasena,
                    rol: rolTexto.toUpperCase() as Rol,
                    estado: estadoTexto.toUpperCase() as Estado
                });
                break;
            }
            case 2: {
                console.table(await service.listar());
                break;
            }
            case 3: {
                const id = Number(await rl.question("ID a buscar: "));
                const usuario = await service.buscar(id);

                if (usuario) {
                    console.table([usuario]);
                } else {
                    console.log("Usuario no encontrado.");
                }
                break;
            }
            case 4: {
                const id = Number(await rl.question("ID a actualizar: "));
                const usuarioExistente = await service.buscar(id);

                if (!usuarioExistente) {
                    console.log("Usuario no existe.");
                    break;
                }

                const nombre = await rl.question(`Nombre (${usuarioExistente.nombre}): `);
                const apellido = await rl.question(`Apellido (${usuarioExistente.apellido}): `);
                const edadTexto = await rl.question(`Edad (${usuarioExistente.edad}): `);
                const correo = await rl.question(`Correo (${usuarioExistente.correo}): `);

                if (correo.trim() !== "" && !validarCorreo(correo)) {
                    console.log("El correo ingresado no tiene un formato válido.");
                    break;
                }

                const contrasenaTexto = await rl.question("Contraseña (dejar vacío para no cambiar): ");
                const rolTexto = await rl.question(`Rol (${usuarioExistente.rol}): `);
                const estadoTexto = await rl.question(`Estado (${usuarioExistente.estado}): `);

                await service.actualizar({
                    id,
                    nombre: nombre.trim() !== "" ? nombre : usuarioExistente.nombre,
                    apellido: apellido.trim() !== "" ? apellido : usuarioExistente.apellido,
                    edad: edadTexto.trim() !== "" ? Number(edadTexto) : usuarioExistente.edad,
                    correo: correo.trim() !== "" ? correo : usuarioExistente.correo,
                    contraseña: contrasenaTexto.trim() !== "" ? Number(contrasenaTexto) : usuarioExistente.contraseña,
                    rol: rolTexto.trim() !== "" ? (rolTexto.toUpperCase() as Rol) : usuarioExistente.rol,
                    estado: estadoTexto.trim() !== "" ? (estadoTexto.toUpperCase() as Estado) : usuarioExistente.estado
                });
                break;
            }
            case 5: {
                const id = Number(await rl.question("ID a eliminar: "));
                const usuarioExistente = await service.buscar(id);

                if (!usuarioExistente) {
                    console.log("Usuario no existe.");
                    break;
                }

                await service.eliminar(id);
                break;
            }
            case 6: {
                console.log("Cerrando sesión...");
                break;
            }
            case 7: {
                await menuCategoria();
                break;
            }
            case 8: {
                await menuProducto();
                break;
            }
            default:
                console.log("Opcion invalida");
        }

    } while (opcion !== 6);
}
