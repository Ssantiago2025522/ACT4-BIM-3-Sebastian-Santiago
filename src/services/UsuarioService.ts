
import { UsuarioRepository } from "../data/UsuarioRepository.js";
import { Usuario } from "../models/Usuario.js";

export class UsuarioServices {
    private repository = new UsuarioRepository();
    
//Método para listar usuarios

    async listar(): Promise<Usuario[]> {
        return await this.repository.obtenerUsuarios();
    }

//Método para agregar

    async agregar(usuario: Usuario): Promise<void> {
        
        try {

            const usuarios = await this.repository.obtenerUsuarios();

            const existe = usuarios.some(u => u.id === usuario.id);

            if (existe) {
                console.log("Ya existe un usuario con ese ID");
                return;
            }

            usuarios.push(usuario);
            await this.repository.guardarUsuarios(usuarios);
            console.log("Usuario agregado correctamente");

        } catch (error) {
            console.log("Error al agregar usuario");
        }
    }




//Método para buscar

async buscar(id: number): Promise <Usuario | undefined> {

    const usuarios = await this.repository.obtenerUsuarios();
    return usuarios.find(u => u.id === id);
}

//Método para actualizar

async actualizar(usuario: Usuario): Promise<void> {
    try {
        const usuarios = await this.repository.obtenerUsuarios();

        const indice = usuarios.findIndex(u => u.id === usuario.id);

        if (indice === -1) {
            console.log("Usuario no existe.");
            return;
        }

        usuarios[indice] = usuario;
        await this.repository.guardarUsuarios(usuarios);

        console.log("Usuario actualizado correctamente")


    } catch (error) {
        console.log("Error al actualizar el usuario");
    }

}

//Metodo para eliminar

async eliminar(id: number): Promise<void> {

    try {
        const usuarios = await this.repository.obtenerUsuarios();
        const nuevos = usuarios.filter(u => u.id !== id);
        
        if (nuevos.length === usuarios.length) {
            false;

        }

        await this.repository.guardarUsuarios(nuevos);
        console.log("Usuario eliminado.");
    } catch (error) {
        console.log("Error al eliminar el usuario")   
    }



}








}