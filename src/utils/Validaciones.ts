
export function validarCorreo(correo: string): boolean {
    const valor = correo.trim();
    return valor.includes("@") && valor.includes(".");
}
