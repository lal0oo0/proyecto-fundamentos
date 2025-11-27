// CARGAR LISTA DE CLIENTES
function cargarClientes() {
    fetch("getClientes.php")
    .then(res => res.json())
    .then(data => {
        let lista = document.getElementById("clientesLista");
        lista.innerHTML = "";

        data.forEach(cliente => {
            let btn = document.createElement("button");
            btn.className = "client-btn";
            btn.textContent = cliente.nombre;
            btn.onclick = () => cargarInfoCliente(cliente.id);
            lista.appendChild(btn);
        });
    });
}

cargarClientes(); // cargar al inicio

// CARGAR INFORMACIÓN DEL CLIENTE SELECCIONADO
function cargarInfoCliente(id) {
    fetch("getClienteInfo.php?id=" + id)
    .then(res => res.json())
    .then(data => {
        document.getElementById("dataBox").classList.remove("hidden");

        document.getElementById("nombre").value = data.nombre;
        document.getElementById("apellidos").value = data.apellidos;
        document.getElementById("telefono").value = data.telefono;
        document.getElementById("correo").value = data.correo;
        document.getElementById("dom1").value = data.domicilio1;
        document.getElementById("dom2").value = data.domicilio2;
    });
}
