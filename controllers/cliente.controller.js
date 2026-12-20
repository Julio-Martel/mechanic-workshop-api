import { registroService, modificarServices, 
         eliminarService, consultarService,
        clientesService } from "../services/cliente.service.js";

const registroController = async(req,res) => {
    try {
        await registroService(req.body);    

        res.status(201).json({
            mensaje: 'Cliente registrado con exito!'
        })

    } catch(error) {
        console.log(error)
        if(error.message === 'BODY VACIO'){
            return res.status(400).json({
                mensaje: 'No se puede registrar sin los datos.'
            })
        }

        if(error.message === 'FORMULARIO INCOMPLETO'){
            return res.status(400).json({
                mensaje: 'Faltan datos obligatorios'
            })
        }

        if(error.message === 'CLIENTE YA REGISTRADO'){
            return res.status(409).json({
                mensaje: 'DNI o Email ya existentes'
            })
        }

        res.status(500).json({
            mensaje: 'ERROR INTERNO'
        })
    }    
}

const modificarController = async(req,res) => {
    try{
        const {id} = (req.params);
        await modificarServices(id,req.body);
         
        res.status(200).json({
            mensaje: 'Datos del cliente actualizados con exito!'
        })

    } catch(error){
        if(error.message === 'CLIENTE NO ENCONTRADO'){
            return res.status(404).json({
                mensaje: 'El cliente no fue encontrado'
            })
        }

        if(error.message === 'BODY VACIO'){
            return res.status(400).json({
                mensaje: 'Debe mandar algun dato'
            })
        }

        res.status(500).json({
            mensaje: 'ERROR INTERNO',
            error:error
        })
    }
}

const eliminarController = async(req,res) => {
    try {
        const {id} = req.params;
        await eliminarService(id);

        res.status(202).json('Eliminado');

    } catch(error){
        
        if(error.message === 'USUARIO NO ENCONTRADO O ELIMINADO'){
            return res.status(404).json('Usuario no encontrado o ya eliminado');
        }

        if(error.message === 'TIENE VEHICULOS'){
            return res.status(403).json({
                mensaje: 'El cliente tiene vehiculos asociados. No se puede eliminar.'
            });
        }

        res.status(500).json(error.message)
    }
}

const consultarController = async(req,res) => {
    try {
        const {id} = req.params;
        const clienteObtenido = await consultarService(id);
    
        res.status(202).json(clienteObtenido);

    } catch(error){
        if(error.message === 'CLIENTE NO ENCONTRADO'){
            return res.status(404).json({
                mensaje: 'ID de cliente no existente'
            })
        }

        res.status(500).json({
            mensaje: 'ERROR INTERNO'
        })
    }
}

const obtenerTodosLosClientesController = async(req,res) => {
    try{
        const clientes = await clientesService(req.query.dni); 

        res.status(202).json(clientes);

    } catch(error){
        if(error.message === 'NO HAY CLIENTES'){
            return res.status(404).json({
                mensaje: 'No hay clientes en la base de datos'
            })
        }

        res.status(500).json({
            mensaje: 'ERROR INTERNO'
        })
    } 
}

export {
    registroController,
    modificarController,
    eliminarController,
    consultarController,
    obtenerTodosLosClientesController
}