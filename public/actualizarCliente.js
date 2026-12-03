const botonCliente = document.getElementById('boton');
const idCliente = document.getElementById('id-cliente');

const actualizarCliente = async(id) => {
    try {
        const clienteActualizado = await fetch(`http://localhost:3000/clientes/actualizar/${id}`, 
            {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    nombre,
                    apellido,
                    dni,
                    telefono,
                    email 
                })
            }
    );

        // CREAR UN OBJETO DINAMICO


        if(!clienteActualizado.ok){
            throw new Error('No se pudo actualizar el cliente.');
        } 

        const resultado = await clienteActualizado.json();

        console.log(resultado);

    } catch(error){
        console.log(error);
    } 
}

botonCliente.addEventListener('click', () => {
    const idClienteValue = idClienteValue.value;

    actualizarCliente(idClienteValue);
})