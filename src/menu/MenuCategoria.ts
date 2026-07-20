import { CategoriaServices } from "../services/CategoriaService.js";
import { rl } from "../utils/Readline.js";
import { Estado } from "../models/Estado.js";

const service = new CategoriaServices();

export async function menuCategoria() {
    let opcion = 0;

    do {
        console.log("\n| MENU CATEGORIAS |");
        console.log("1. Agregar");
        console.log("2. Listar");
        console.log("3. Buscar");
        console.log("4. Actualizar");
        console.log("5. Eliminar");
        console.log("6. Volver");

        opcion = Number(await rl.question("Opcion: "));

        switch (opcion) {
            case 1: {
                const id = Number(await rl.question("ID: "));
                const nombre = await rl.question("Nombre: ");
                const descripcion = await rl.question("Descripcion: ");
                const estadoTexto = await rl.question("Estado (ACTIVO/INACTIVO/SUSPENDIDO): ");

                await service.agregar({
                    id,
                    nombre,
                    descripcion,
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
                const categoria = await service.buscar(id);

                if (categoria) {
                    console.table([categoria]);
                } else {
                    console.log("Categoria no encontrada.");
                }
                break;
            }
            case 4: {
                const id = Number(await rl.question("ID a actualizar: "));
                const categoriaExistente = await service.buscar(id);

                if (!categoriaExistente) {
                    console.log("Categoria no existe.");
                    break;
                }

                const nombre = await rl.question(`Nombre (${categoriaExistente.nombre}): `);
                const descripcion = await rl.question(`Descripcion (${categoriaExistente.descripcion}): `);
                const estadoTexto = await rl.question(`Estado (${categoriaExistente.estado}): `);

                await service.actualizar({
                    id,
                    nombre: nombre.trim() !== "" ? nombre : categoriaExistente.nombre,
                    descripcion: descripcion.trim() !== "" ? descripcion : categoriaExistente.descripcion,
                    estado: estadoTexto.trim() !== "" ? (estadoTexto.toUpperCase() as Estado) : categoriaExistente.estado
                });
                break;
            }
            case 5: {
                const id = Number(await rl.question("ID a eliminar: "));
                const categoriaExistente = await service.buscar(id);

                if (!categoriaExistente) {
                    console.log("Categoria no existe.");
                    break;
                }

                await service.eliminar(id);
                break;
            }
            case 6: {
                console.log("Volviendo al menu principal...");
                break;
            }
            default:
                console.log("Opcion invalida");
        }

    } while (opcion !== 6);
}
