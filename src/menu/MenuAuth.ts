import { AuthServices } from "../services/AuthService.js";
import { rl } from "../utils/Readline.js";
import { menuPrincipal } from "./MenuPrincipal.js";

const auth = new AuthServices();

export async function menuAuth() {
    let opcion = 0;

    do {
        console.log("\n| BIENVENIDO |");
        console.log("1. Iniciar sesión");
        console.log("2. Registrarse");
        console.log("3. Salir");

        opcion = Number(await rl.question("Opcion: "));

        switch (opcion) {
            case 1: {
                const correo = await rl.question("Correo: ");
                const contraseña = Number(await rl.question("Contraseña: "));

                const resultado = await auth.login(correo, contraseña);
                console.log(resultado.mensaje);

                if (resultado.ok && resultado.usuario) {
                    console.log(`\n¡Hola, ${resultado.usuario.nombre}!`);
                    await menuPrincipal(resultado.usuario);
                }
                break;
            }
            case 2: {
                const nombre = await rl.question("Nombre: ");
                const apellido = await rl.question("Apellido: ");
                const edad = Number(await rl.question("Edad: "));
                const correo = await rl.question("Correo: ");
                const contraseña = Number(await rl.question("Contraseña: "));

                const resultado = await auth.registrar({ nombre, apellido, edad, correo, contraseña });
                console.log(resultado.mensaje);
                break;
            }
            case 3: {
                console.log("Saliendo del programa...");
                break;
            }
            default:
                console.log("Opcion invalida");
        }

    } while (opcion !== 3);

    rl.close();
}
