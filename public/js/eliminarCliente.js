const botonEliminar = document.getElementById('boton-eliminar');
const mensajeContenedor = document.getElementById('mensaje');
const mensaje = document.createElement('h1');
const contendorPrincipal = document.getElementById('contenedor-principal');

mensaje.classList.add('mensaje')


const eliminarCliente = async(idClienteValue) => {
    try{
        const respuesta = await fetch(`http://localhost:3000/clientes/${idClienteValue}`,{
            method: 'DELETE'
          })

        const datos = await respuesta.json();

        if(!respuesta.ok){
             mensaje.textContent = datos;
        } else {
             mensaje.textContent = 'Cliente eliminado correctamente!'
        }

    
    } catch(error){
        mensaje.textContent = 'No se ha podido eliminar.'
    }

    contendorPrincipal.innerHTML = '';
    mensajeContenedor.appendChild(mensaje);
    contendorPrincipal.append(mensajeContenedor);
}

botonEliminar.addEventListener('click', () => {
    const idCliente = document.getElementById('id-cliente');
    const idClienteValue = parseInt(idCliente.value);

    eliminarCliente(idClienteValue);
});
