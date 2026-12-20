import { verificarClientePorDni, registrarCliente, 
         modificarCliente, encontrarCliente, 
         eliminarCliente, consultarCliente,
         todosLosClientes, vehiculosRegistradosDeUnCliente,
        encontrarClientePorDNI} from "../models/cliente.model.js";

import { clientesConMasDeDosVehiculosModel } from "../models/vehiculos.models.js";

const registroService = async(data) => {

    if(!data || Object.keys(data).length === 0){
        throw new Error('BODY VACIO');
    } 

    if(!data.nombre || !data.apellido || !data.dni || !data.telefono || !data.email){
        throw new Error('FORMULARIO INCOMPLETO');
    }

    const verificarCliente = await verificarClientePorDni(data.dni,data.email);

    if(verificarCliente !== undefined){
        throw new Error('CLIENTE YA REGISTRADO');
    }
    
    const clienteRegistrado = await registrarCliente(data);

    return clienteRegistrado;
}

const modificarServices = async(id,data) => {
    const clienteEncontrado = await encontrarCliente(id);

    if(clienteEncontrado === undefined){
        throw new Error(`CLIENTE NO ENCONTRADO`);
    }

    if(!data || Object.keys(data).length === 0){
        throw new Error(`BODY VACIO`);
    }

    const modCliente = await modificarCliente(data,id);

    return modCliente;
}

const eliminarService = async(id) => {

    const poseeVehiculosRegistrados = await vehiculosRegistradosDeUnCliente(id);

    if(poseeVehiculosRegistrados > 0){
        throw new Error("TIENE VEHICULOS");
    }

    const usuarioEliminado = await eliminarCliente(id);

    if(usuarioEliminado[0] === undefined){
        throw new Error(`USUARIO NO ENCONTRADO O ELIMINADO`);
    }

    if(usuarioEliminado.affectedRows === 0){
        throw new Error(`NO SE PUDO BORRAR`);
    }

    return 'usuarioEliminado';
}

const consultarService = async(id) => {

    const clienteObtenido = await consultarCliente(id);

    if(clienteObtenido === undefined){
        throw new Error('CLIENTE NO ENCONTRADO');       
    }

    return clienteObtenido;
}

const clientesService = async(dni) => {

    let clientes;
    const clientesConMasDeDosVehiculos = await clientesConMasDeDosVehiculosModel();

    if(!dni){
        clientes = await todosLosClientes();
        
        if(clientes.length === 0){
            throw new Error("NO HAY CLIENTES");
        }
    } else {
        clientes = await encontrarClientePorDNI(dni);
    }

    /*let data = {
        clientes: clientes,
        clientesConMasDeDosVehiculos: clientesConMasDeDosVehiculos
    }*/

    return clientes;
}


export {
    registroService,
    modificarServices,
    eliminarService,
    consultarService,
    clientesService
}