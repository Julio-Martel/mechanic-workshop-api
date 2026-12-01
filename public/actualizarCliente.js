const botonCliente = document.getElementById('boton');

/*
APLICAR FUNCION PARA LUEGO MANDAR LOS DATOS DEL CLIENTE Y ACTUALIZARLOS
    SERIA MAS CONVENIENTE QUE AL QUERER ACTUALIZAR X CLIENTE, UTILIZAR UN INPUT CON EL ID PARA LUEGO BUSCARLO Y SI E
    ES EL CORRECTO PARA LUEGO ACTUALIZARLO


*/

const actualizarCliente = async(id) => {
    try {
        const clienteActualizado = await fetch(`http://localhost:3000/clientes/actualizar/${id}`);



    } catch(error){

    } 
}


botonCliente.addEventListener('click', (id) => {
    actualizarCliente(id);
})