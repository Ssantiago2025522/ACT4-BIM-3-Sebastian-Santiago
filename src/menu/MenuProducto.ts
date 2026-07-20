import { ProductoServices } from "../services/ProductoService.js";
import { rl } from "../utils/Readline.js";
import { Estado } from "../models/Estado.js";

const service = new ProductoServices();

export async function menuProducto() {
    let opcion = 0;

    do {
        console.log("\n| MENU PRODUCTOS |");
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
                const precio = Number(await rl.question("Precio: "));
                const stock = Number(await rl.question("Stock: "));
                const categoriaId = Number(await rl.question("ID de la categoria: "));
                const estadoTexto = await rl.question("Estado (ACTIVO/INACTIVO/SUSPENDIDO): ");

                await service.agregar({
                    id,
                    nombre,
                    descripcion,
                    precio,
                    stock,
                    categoriaId,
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
                const producto = await service.buscar(id);

                if (producto) {
                    console.table([producto]);
                } else {
                    console.log("Producto no encontrado.");
                }
                break;
            }
            case 4: {
                const id = Number(await rl.question("ID a actualizar: "));
                const productoExistente = await service.buscar(id);

                if (!productoExistente) {
                    console.log("Producto no existe.");
                    break;
                }

                const nombre = await rl.question(`Nombre (${productoExistente.nombre}): `);
                const descripcion = await rl.question(`Descripcion (${productoExistente.descripcion}): `);
                const precioTexto = await rl.question(`Precio (${productoExistente.precio}): `);
                const stockTexto = await rl.question(`Stock (${productoExistente.stock}): `);
                const categoriaTexto = await rl.question(`ID de la categoria (${productoExistente.categoriaId}): `);
                const estadoTexto = await rl.question(`Estado (${productoExistente.estado}): `);

                await service.actualizar({
                    id,
                    nombre: nombre.trim() !== "" ? nombre : productoExistente.nombre,
                    descripcion: descripcion.trim() !== "" ? descripcion : productoExistente.descripcion,
                    precio: precioTexto.trim() !== "" ? Number(precioTexto) : productoExistente.precio,
                    stock: stockTexto.trim() !== "" ? Number(stockTexto) : productoExistente.stock,
                    categoriaId: categoriaTexto.trim() !== "" ? Number(categoriaTexto) : productoExistente.categoriaId,
                    estado: estadoTexto.trim() !== "" ? (estadoTexto.toUpperCase() as Estado) : productoExistente.estado
                });
                break;
            }
            case 5: {
                const id = Number(await rl.question("ID a eliminar: "));
                const productoExistente = await service.buscar(id);

                if (!productoExistente) {
                    console.log("Producto no existe.");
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
