const productos = [
    {
        id: 1,
        nombre: "Kuchen de Frambuesa",
        precio: 12500,
        descripcion: "Tradición alemana con frutos rojos locales.",
        imagen: "https://cdn.shopify.com/s/files/1/0104/4391/5319/files/content_KUCHEN_DE_FRAMBUESA-1.jpg"
    },
    {
        id: 2,
        nombre: "Alfajores de Maicena",
        precio: 1500,
        descripcion: "Rellenos con el mejor manjar de campo.",
        imagen: "https://www.ohmargott.com/content/uploads/2020/05/DSC00628-01-e1588557286234.jpeg"
    },
    {
        id: 3,
        nombre: "Torta Mil Hojas",
        precio: 22000,
        descripcion: "Hojarasca crujiente y capas de dulzura.",
        imagen: "https://cloudfront-us-east-1.images.arcpublishing.com/infobae/LMDOXHE4NBBQJATNFWXD3XBINY.jpg"
    },
    {
        id: 4,
        nombre: "Muffins de Arándano",
        precio: 1800,
        descripcion: "Esponjosos y cargados de fruta fresca.",
        imagen: "https://deliciaskitchen.b-cdn.net/wp-content/uploads/2022/02/muffins-de-arandanos-receta-facil-y-sana.jpg"
    }
];

let carrito = JSON.parse(localStorage.getItem('carritoTemucoDulce')) || [];

function renderizarProductos() {
    const contenedorProductos = document.getElementById('contenedor-productos');
    if (!contenedorProductos) return; 

    contenedorProductos.innerHTML = "";
    
    productos.forEach(producto => {
        const col = document.createElement('div');
        col.classList.add('col');

        col.innerHTML = `
            <div class="card h-100 shadow-sm border-0">
                <img src="${producto.imagen}" class="card-img-top" alt="${producto.nombre}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title text-dark">${producto.nombre}</h5>
                    <p class="card-text text-muted small">${producto.descripcion}</p>
                    <div class="mt-auto d-flex justify-content-between align-items-center">
                        <span class="text-primary fw-bold">$${producto.precio.toLocaleString('es-CL')}</span>
                        <div class="btn-group">
                            <a href="producto.html?id=${producto.id}" class="btn btn-sm btn-outline-warning">Ver</a>
                            <button onclick="agregarAlCarrito(${producto.id})" class="btn btn-sm btn-warning">Agregar</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        contenedorProductos.appendChild(col);
    });
}

window.agregarAlCarrito = (id) => {
    const productoEncontrado = productos.find(p => p.id === id);
    carrito.push(productoEncontrado);
    localStorage.setItem('carritoTemucoDulce', JSON.stringify(carrito));
    actualizarContador();
};

function actualizarContador() {
    const contadorCarrito = document.getElementById('contador-carrito');
    if (contadorCarrito) {
        contadorCarrito.innerText = carrito.length;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderizarProductos();
    actualizarContador(); // Llamamos aquí también para que el número persista al recargar
});