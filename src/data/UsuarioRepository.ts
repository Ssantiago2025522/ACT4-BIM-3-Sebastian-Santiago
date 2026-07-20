import { readFile, writeFile } from "fs/promises";
import { Usuario } from "../models/Usuario.js";

export class UsuarioRepository {
    
    // Dar la ruta de donde se almacenara mi archivo JSON
    private ruta = "./src/data/usuarios.json";

    // Metodo para obtener los usuarios del archivo JSON
    async obtenerUsuarios(): Promise<Usuario[]> {
        try { 
            const datos = await readFile(this.ruta, "utf-8");
            return JSON.parse(datos);
        } catch (error) {
            return [];
        }
    } 

    // Método para guardarUsuarios

    async guardarUsuarios(usuarios: Usuario[]): Promise<void> {
        try {
            await writeFile(
                this.ruta,
                JSON.stringify(usuarios, null, 4)
            )
        } catch (error) {
            console.log("Error al guardar");
            throw error;
        }


    }
}