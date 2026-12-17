const botonEliminar = document.getElementById('boton-eliminar');
const mensajeContenedor = document.getElementById('mensaje');
const mensaje = document.createElement('h1');

const eliminarCliente = async(idClienteValue) => {
    try{
        const respuesta = await fetch(`http://localhost:3000/clientes/${idClienteValue}`,{
            method: 'DELETE'
          })

        if(!respuesta.ok){
            console.log(error);
        }

        mensaje.textContent = 'Cliente eliminado correctamente!'

    } catch(error){
        mensaje.textContent = 'No se ha podido eliminar.'
    }

    mensajeContenedor.appendChild(mensaje);

}


botonEliminar.addEventListener('click', () => {
    const idCliente = document.getElementById('id-cliente');
    const idClienteValue = parseInt(idCliente.value);

    eliminarCliente(idClienteValue);
});