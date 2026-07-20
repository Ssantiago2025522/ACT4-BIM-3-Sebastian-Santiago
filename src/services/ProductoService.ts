import { ProductoRepository } from "../data/ProductoRepository.js";
import { CategoriaRepository } from "../data/CategoriaRepository.js";
import { Producto } from "../models/Producto.js";

export class ProductoServices {
    private repository = new ProductoRepository();
    private categoriaRepository = new CategoriaRepository();

    //Método para listar productos
    async listar(): Promise<Producto[]> {
        try {
            return await this.repository.obtenerProductos();
        } catch (error) {
            console.log("Error al listar productos");
            return [];
        }
    }

    //Método para agregar
    async agregar(producto: Producto): Promise<void> {
        try {
            if (!producto.nombre || producto.nombre.trim() === "") {
                console.log("El nombre del producto es obligatorio.");
                return;
            }

            if (producto.precio < 0) {
                console.log("El precio no puede ser negativo.");
                return;
            }

            if (producto.stock < 0) {
                console.log("El stock no puede ser negativo.");
                return;
            }

            const categorias = await this.categoriaRepository.obtenerCategorias();
            const categoriaExiste = categorias.some(c => c.id === producto.categoriaId);

            if (!categoriaExiste) {
                console.log("La categoria indicada no existe.");
                return;
            }

            const productos = await this.repository.obtenerProductos();

            const existe = productos.some(p => p.id === producto.id);

            if (existe) {
                console.log("Ya existe un producto con ese ID");
                return;
            }

            productos.push(producto);
            await this.repository.guardarProductos(productos);
            console.log("Producto agregado correctamente");

        } catch (error) {
            console.log("Error al agregar producto");
        }
    }

    //Método para buscar
    async buscar(id: number): Promise<Producto | undefined> {
        try {
            const productos = await this.repository.obtenerProductos();
            return productos.find(p => p.id === id);
        } catch (error) {
            console.log("Error al buscar producto");
            return undefined;
        }
    }

    //Método para actualizar
    async actualizar(producto: Producto): Promise<void> {
        try {
            if (!producto.nombre || producto.nombre.trim() === "") {
                console.log("El nombre del producto es obligatorio.");
                return;
            }

            if (producto.precio < 0) {
                console.log("El precio no puede ser negativo.");
                return;
            }

            if (producto.stock < 0) {
                console.log("El stock no puede ser negativo.");
                return;
            }

            const categorias = await this.categoriaRepository.obtenerCategorias();
            const categoriaExiste = categorias.some(c => c.id === producto.categoriaId);

            if (!categoriaExiste) {
                console.log("La categoria indicada no existe.");
                return;
            }

            const productos = await this.repository.obtenerProductos();

            const indice = productos.findIndex(p => p.id === producto.id);

            if (indice === -1) {
                console.log("Producto no existe.");
                return;
            }

            productos[indice] = producto;
            await this.repository.guardarProductos(productos);

            console.log("Producto actualizado correctamente");

        } catch (error) {
            console.log("Error al actualizar el producto");
        }
    }

    //Metodo para eliminar
    async eliminar(id: number): Promise<void> {
        try {
            const productos = await this.repository.obtenerProductos();
            const nuevos = productos.filter(p => p.id !== id);

            if (nuevos.length === productos.length) {
                console.log("Producto no existe.");
                return;
            }

            await this.repository.guardarProductos(nuevos);
            console.log("Producto eliminado.");
        } catch (error) {
            console.log("Error al eliminar el producto")
        }
    }
}
