const botonCliente = document.getElementById('boton');

const actualizarCliente = async(id) => {
    try {
        const clienteActualizado = await fetch(`http://localhost:3000/clientes/actualizar/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                // aqui ira el valor a modificar, que podra ser variable
            })
        });


        if(!clienteActualizado.ok){
            throw new Error('No se pudo actualizar el cliente.');
        }

        const resultado = clienteActualizado.json();


    } catch(error){

    } 
}


botonCliente.addEventListener('click', (id) => {
    actualizarCliente(id);
})