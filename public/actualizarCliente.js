const botonCliente = document.getElementById('boton');
const idCliente = document.getElementById('id-cliente');
const nombreCliente = document.getElementById('nom-cliente');
const apellidoCliente = document.getElementById('ape-cliente');
const dniCliente = document.getElementById('dni-cliente');
const telCliente = document.getElementById('tel-cliente');
const emailCliente = document.getElementById('em-cliente');

const contendorPrincipal = document.getElementById('contenedor-form-button');

const actualizarCliente = async(id,datos) => {
    const mensaje = document.createElement('h1');
    try {
        const clienteActualizado = await fetch(`http://localhost:3000/clientes/actualizar/${id}`, 
            {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(datos)
            }
        );

        if(!clienteActualizado.ok){
            throw new Error('No se pudo actualizar el cliente.');
        } 

        await clienteActualizado.json();

        mensaje.textContent = 'CLIENTE ACTUALIZADO';


    } catch(error){
        mensaje.textContent = 'NO SE PUDO ACTUALIZAR EL CLIENTE'
    } 

    return mensaje;
}

botonCliente.addEventListener('click', () => {
    const datosCliente = {};
    
    const idClienteValue = parseInt(idCliente.value);
    const nombreClienteValue = nombreCliente.value;
    const apellidoClienteValue = apellidoCliente.value;
    const dniClienteValue = dniCliente.value;
    const telClienteValue = telCliente.value;
    const emailClienteValue = emailCliente.value;

    if(nombreClienteValue){
        datosCliente.nombre = nombreClienteValue;
    }

    if(apellidoClienteValue){
        datosCliente.apellido = apellidoClienteValue;
    }

    if(dniClienteValue){
        datosCliente.dni = dniClienteValue;
    }

    if(telClienteValue){
        datosCliente.telefono = telClienteValue;
    }

    if(emailClienteValue){
        datosCliente.email = emailClienteValue;
    }

    const resultado = actualizarCliente(idClienteValue,datosCliente);

    contendorPrincipal.innerHTML = '';
    contendorPrincipal.appendChild(resultado);
})