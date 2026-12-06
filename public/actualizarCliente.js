const botonCliente = document.getElementById('boton');
const idCliente = document.getElementById('id-cliente');
const nombreCliente = document.getElementById('nom-cliente');
const apellidoCliente = document.getElementById('ape-cliente');
const dniCliente = document.getElementById('dni-cliente');
const telCliente = document.getElementById('tel-cliente');
const emailCliente = document.getElementById('em-cliente');

const mensaje = document.createElement('h1');
const contendorPrincipal = document.getElementById('contenedor-form-button');

/*

const actualizarCliente = async(id,datos) => {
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

        const resultado = await clienteActualizado.json();

        contendorPrincipal.innerHTML = '';
        mensaje.textContent = 'CLIENTE ACTUALIZADO';

        contendorPrincipal.appendChild(mensaje);


    } catch(error){
        mensaje.textContent = 'NO SE PUDO ACTUALIZAR EL CLIENTE'
    } 
}

    
        continuar aqui para que se vea visualmente
    
    
    */


botonCliente.addEventListener('click', () => {
    const datosCliente = {};
    
    const idClienteValue = idCliente.value;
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


    console.log(datosCliente);

    //actualizarCliente(idClienteValue,datosCliente);
})