let carrito = [];
let total = 0;

function agregarCarrito(nombre, precio) {
    carrito.push({ nombre, precio });
    total += precio;
    actualizarCarrito();
}

function actualizarCarrito() {
    const lista = document.getElementById("carrito-lista");
    if (!lista) return;

    lista.innerHTML = "";

    carrito.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.nombre} - $${item.precio.toFixed(2)}`;
        lista.appendChild(li);
    });

    document.getElementById("total").textContent = total.toFixed(2);
}

function finalizarCompra() {
    if (carrito.length === 0) {
        alert("Tu carrito está vacío");
        return;
    }

    alert("¡Gracias por tu compra!");
    carrito = [];
    total = 0;
    actualizarCarrito();
}
