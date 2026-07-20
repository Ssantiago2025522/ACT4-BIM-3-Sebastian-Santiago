import { CategoriaRepository } from "../data/CategoriaRepository.js";
import { Categoria } from "../models/Categoria.js";

export class CategoriaServices {
    private repository = new CategoriaRepository();

    //Método para listar categorias
    async listar(): Promise<Categoria[]> {
        try {
            return await this.repository.obtenerCategorias();
        } catch (error) {
            console.log("Error al listar categorias");
            return [];
        }
    }

    //Método para agregar
    async agregar(categoria: Categoria): Promise<void> {
        try {
            if (!categoria.nombre || categoria.nombre.trim() === "") {
                console.log("El nombre de la categoria es obligatorio.");
                return;
            }

            const categorias = await this.repository.obtenerCategorias();

            const existe = categorias.some(c => c.id === categoria.id);

            if (existe) {
                console.log("Ya existe una categoria con ese ID");
                return;
            }

            const nombreDuplicado = categorias.some(
                c => c.nombre.trim().toLowerCase() === categoria.nombre.trim().toLowerCase()
            );

            if (nombreDuplicado) {
                console.log("Ya existe una categoria con ese nombre.");
                return;
            }

            categorias.push(categoria);
            await this.repository.guardarCategorias(categorias);
            console.log("Categoria agregada correctamente");

        } catch (error) {
            console.log("Error al agregar categoria");
        }
    }

    //Método para buscar
    async buscar(id: number): Promise<Categoria | undefined> {
        try {
            const categorias = await this.repository.obtenerCategorias();
            return categorias.find(c => c.id === id);
        } catch (error) {
            console.log("Error al buscar categoria");
            return undefined;
        }
    }

    //Método para actualizar
    async actualizar(categoria: Categoria): Promise<void> {
        try {
            if (!categoria.nombre || categoria.nombre.trim() === "") {
                console.log("El nombre de la categoria es obligatorio.");
                return;
            }

            const categorias = await this.repository.obtenerCategorias();

            const indice = categorias.findIndex(c => c.id === categoria.id);

            if (indice === -1) {
                console.log("Categoria no existe.");
                return;
            }

            categorias[indice] = categoria;
            await this.repository.guardarCategorias(categorias);

            console.log("Categoria actualizada correctamente");

        } catch (error) {
            console.log("Error al actualizar la categoria");
        }
    }

    //Metodo para eliminar
    async eliminar(id: number): Promise<void> {
        try {
            const categorias = await this.repository.obtenerCategorias();
            const nuevas = categorias.filter(c => c.id !== id);

            if (nuevas.length === categorias.length) {
                console.log("Categoria no existe.");
                return;
            }

            await this.repository.guardarCategorias(nuevas);
            console.log("Categoria eliminada.");
        } catch (error) {
            console.log("Error al eliminar la categoria")
        }
    }
}
