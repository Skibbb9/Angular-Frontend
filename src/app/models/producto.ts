//Estas creando un molde para representar productos en tu aplicacion
//Aquí defines una clase pública llamada producto y la exportas para poder usarla en otros archivos (importarla en servicios, controladores, etc.).
export class producto{
    _id?: number; //_id?: number; → El signo ? significa que este campo es opcional
    nombre: string;  //Puede venir del backend (MongoDB, SQL, etc.), pero no es obligatorio al crear un nuevo producto.
    categoria: string;
    ubicacion: string;
    precio: number;

    //El constructor recibe esos parámetros y asigna sus valores a la instancia de la clase.
    constructor (nombre: string , categoria: string, ubicacion: string, precio: number) {
        this.nombre= nombre;
        this.categoria= categoria;
        this.ubicacion= ubicacion;       
        this.precio= precio;
     

        
    }
}

