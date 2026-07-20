import { readFile, writeFile } from "fs/promises";
import { Categoria } from "../models/Categoria.js";

export class CategoriaRepository {

    // Dar la ruta de donde se almacenara mi archivo JSON
    private ruta = "./src/data/categorias.json";

    // Metodo para obtener las categorias del archivo JSON
    async obtenerCategorias(): Promise<Categoria[]> {
        try {
            const datos = await readFile(this.ruta, "utf-8");
            return JSON.parse(datos);
        } catch (error) {
            return [];
        }
    }

    // Método para guardarCategorias
    async guardarCategorias(categorias: Categoria[]): Promise<void> {
        try {
            await writeFile(
                this.ruta,
                JSON.stringify(categorias, null, 4)
            )
        } catch (error) {
            console.log("Error al guardar");
            throw error;
        }
    }
}
