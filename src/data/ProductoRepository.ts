import { readFile, writeFile } from "fs/promises";
import { Producto } from "../models/Producto.js";

export class ProductoRepository {

    // Dar la ruta de donde se almacenara mi archivo JSON
    private ruta = "./src/data/productos.json";

    // Metodo para obtener los productos del archivo JSON
    async obtenerProductos(): Promise<Producto[]> {
        try {
            const datos = await readFile(this.ruta, "utf-8");
            return JSON.parse(datos);
        } catch (error) {
            return [];
        }
    }

    // Método para guardarProductos
    async guardarProductos(productos: Producto[]): Promise<void> {
        try {
            await writeFile(
                this.ruta,
                JSON.stringify(productos, null, 4)
            )
        } catch (error) {
            console.log("Error al guardar");
            throw error;
        }
    }
}
