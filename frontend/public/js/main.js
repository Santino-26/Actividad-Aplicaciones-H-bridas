// =====================
// IMÁGENES POR PRODUCTO
// =====================
const imagenesProductos = {
  "Café Frappuccino": "img/caffes/capuchinos/2022-03_Cafe Frapp 425x425 sin fondo.png",
  "Caramel Frappuccino": "img/caffes/capuchinos/2022-03_Caramel Frapp 425x425 sin fondo (1).png",
  "Mocha Frappuccino": "img/caffes/capuchinos/2022-03_Mocha Frapp 425x425 sin fondo (1).png",
  "Mocha Creme Frappuccino": "img/caffes/capuchinos/2022-03_Mocha Frapp 425x425 sin fondo.png",
  "Mocha Blanco Frappuccino": "img/caffes/capuchinos/2022-03_White Mocha Frapp 425x425 sin fondo.png",
};

const iconosCategorias = {
  "Cafés Calientes": "☕",
  "Cafés Fríos": "🧊",
  "Frappuccinos": "🥤",
};

// =====================
// ESTILOS
// =====================
const estilos = document.createElement("style");
estilos.textContent = `
  @keyframes modalIn {
    from { transform: translateY(20px) scale(0.97); opacity: 0; }
    to { transform: translateY(0) scale(1); opacity: 1; }
  }

  /* LAYOUT MENU */
  #menu-layout {
    display: flex;
    min-height: 600px;
    width: 100%;
  }

  /* SIDEBAR */
  #menu-sidebar {
    width: 200px;
    flex-shrink: 0;
    padding: 32px 16px 32px 24px;
    border-right: 1px solid #e0dcd6;
    position: sticky;
    top: 72px;
    height: fit-content;
  }
  .sidebar-grupo { margin-bottom: 24px; }
  .sidebar-grupo-titulo {
    font-weight: 800;
    font-size: 15px;
    color: #1e3932;
    margin-bottom: 8px;
  }
  .sidebar-item {
    display: block;
    padding: 6px 0;
    font-size: 14px;
    color: #4a4a4a;
    cursor: pointer;
    text-decoration: none;
    transition: color 0.2s;
  }
  .sidebar-item:hover { color: #00704A; }
  .sidebar-item.activo { color: #00704A; font-weight: 700; }

  /* CONTENIDO */
  #menu-contenido {
    flex: 1;
    padding: 32px 32px 32px 40px;
  }
  .menu-titulo-principal {
    font-size: 28px;
    font-weight: 800;
    color: #1e3932;
    margin-bottom: 32px;
  }

  /* SECCIÓN CATEGORÍA */
  .categoria-seccion {
    margin-bottom: 48px;
  }
  .categoria-titulo {
    font-size: 20px;
    font-weight: 800;
    color: #1e3932;
    margin-bottom: 4px;
    padding-top: 8px;
  }
  .categoria-divider {
    border: none;
    border-top: 2px solid #e0dcd6;
    margin-bottom: 20px;
  }
  .categoria-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0;
  }

  /* ITEM PRODUCTO */
  .producto-item {
    display: flex;
    align-items: center;
    gap: 20px;
    padding: 16px 12px;
    cursor: pointer;
    border-radius: 12px;
    transition: background 0.2s;
    text-decoration: none;
  }
  .producto-item:hover { background: #f5f0ea; }
  .producto-item-img {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: #1e3932;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    flex-shrink: 0;
  }
  .producto-item-img img {
    width: 90%;
    height: 90%;
    object-fit: contain;
  }
  .producto-item-img .icono-fallback {
    font-size: 36px;
  }
  .producto-item-nombre {
    font-size: 15px;
    font-weight: 600;
    color: #1e3932;
    line-height: 1.3;
  }

  /* MODAL */
  #modal-overlay {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.6);
    z-index: 9999;
    align-items: center;
    justify-content: center;
    backdrop-filter: blur(4px);
  }
  #modal-overlay.activo { display: flex; }
  .modal-box {
    background: #1e3932;
    border-radius: 20px;
    max-width: 560px;
    width: 90%;
    overflow: hidden;
    box-shadow: 0 20px 60px rgba(0,0,0,0.4);
    animation: modalIn 0.3s ease;
    position: relative;
  }
  .modal-inner {
    display: flex;
    min-height: 260px;
  }
  .modal-left {
    flex: 1;
    padding: 36px 32px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .modal-right {
    width: 200px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    background: rgba(255,255,255,0.06);
  }
  .modal-right img {
    width: 150px;
    height: 150px;
    object-fit: contain;
  }
  .modal-right .modal-icono { font-size: 80px; }
  .modal-categoria-label {
    color: #00a862;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 2px;
    margin-bottom: 8px;
  }
  .modal-nombre {
    font-size: 24px;
    font-weight: 800;
    color: #fff;
    margin-bottom: 14px;
    line-height: 1.2;
  }
  .modal-descripcion {
    color: rgba(255,255,255,0.75);
    font-size: 13px;
    line-height: 1.7;
  }
  .modal-footer {
    padding: 14px 32px;
    border-top: 1px solid rgba(255,255,255,0.1);
  }
  .modal-btn-cerrar {
    padding: 9px 22px;
    border: 2px solid rgba(255,255,255,0.4);
    background: transparent;
    color: #fff;
    border-radius: 24px;
    font-weight: 600;
    font-size: 13px;
    cursor: pointer;
    transition: all 0.2s;
  }
  .modal-btn-cerrar:hover { border-color: #fff; background: rgba(255,255,255,0.1); }
  .modal-x {
    position: absolute;
    top: 14px;
    right: 14px;
    background: rgba(255,255,255,0.15);
    border: none;
    border-radius: 50%;
    width: 34px;
    height: 34px;
    cursor: pointer;
    color: #fff;
    font-size: 15px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.2s;
  }
  .modal-x:hover { background: rgba(255,255,255,0.3); }

  @media (max-width: 768px) {
    #menu-layout { flex-direction: column; }
    #menu-sidebar { display: none; }
    .categoria-grid { grid-template-columns: 1fr; }
    .modal-inner { flex-direction: column; }
    .modal-right { width: 100%; height: 160px; }
  }
`;
document.head.appendChild(estilos);

// =====================
// MODAL
// =====================
const crearModal = () => {
  if (document.getElementById("modal-overlay")) return;
  const modal = document.createElement("div");
  modal.id = "modal-overlay";
  modal.innerHTML = `
    <div class="modal-box">
      <button class="modal-x" id="modal-cerrar">✕</button>
      <div class="modal-inner">
        <div class="modal-left">
          <p class="modal-categoria-label" id="modal-categoria"></p>
          <h3 class="modal-nombre" id="modal-nombre"></h3>
          <p class="modal-descripcion" id="modal-descripcion"></p>
        </div>
        <div class="modal-right" id="modal-right"></div>
      </div>
      <div class="modal-footer">
        <button class="modal-btn-cerrar" id="modal-btn-cerrar">Cerrar</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  document.getElementById("modal-cerrar").addEventListener("click", cerrarModal);
  document.getElementById("modal-btn-cerrar").addEventListener("click", cerrarModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) cerrarModal(); });
};

const abrirModal = (producto) => {
  const imagen = imagenesProductos[producto.nombre];
  const icono = iconosCategorias[producto.categoria] || "☕";
  const right = document.getElementById("modal-right");
  right.innerHTML = imagen
    ? `<img src="${imagen}" alt="${producto.nombre}" onerror="this.parentElement.innerHTML='<span class=modal-icono>${icono}</span>'">`
    : `<span class="modal-icono">${icono}</span>`;
  document.getElementById("modal-categoria").textContent = producto.categoria;
  document.getElementById("modal-nombre").textContent = producto.nombre;
  document.getElementById("modal-descripcion").textContent = producto.descripcion;
  document.getElementById("modal-overlay").classList.add("activo");
};

const cerrarModal = () => {
  document.getElementById("modal-overlay").classList.remove("activo");
};

// =====================
// RENDER
// =====================
const productosGrid = document.getElementById("productos-grid");
let todosLosProductos = [];

const renderizarMenu = (productos) => {
  todosLosProductos = productos;
  productosGrid.innerHTML = "";
  productosGrid.style.display = "block";

  // Agrupar por categoría
  const categorias = {};
  productos.forEach(p => {
    if (!categorias[p.categoria]) categorias[p.categoria] = [];
    categorias[p.categoria].push(p);
  });

  // Layout
  const layout = document.createElement("div");
  layout.id = "menu-layout";

  // Sidebar
  const sidebar = document.createElement("div");
  sidebar.id = "menu-sidebar";
  sidebar.innerHTML = `
    <div class="sidebar-grupo">
      <p class="sidebar-grupo-titulo">Bebidas</p>
      ${Object.keys(categorias).map(cat => `
        <a class="sidebar-item" href="#cat-${cat.replace(/\s+/g, "-")}">${cat}</a>
      `).join("")}
    </div>
  `;

  // Contenido
  const contenido = document.createElement("div");
  contenido.id = "menu-contenido";
  contenido.innerHTML = `<h2 class="menu-titulo-principal">Menú</h2>`;

  Object.entries(categorias).forEach(([cat, items]) => {
    const seccion = document.createElement("div");
    seccion.className = "categoria-seccion";
    seccion.id = `cat-${cat.replace(/\s+/g, "-")}`;
    seccion.innerHTML = `
      <h3 class="categoria-titulo">${cat}</h3>
      <hr class="categoria-divider">
      <div class="categoria-grid">
        ${items.map(p => {
          const imagen = imagenesProductos[p.nombre];
          const icono = iconosCategorias[cat] || "☕";
          const imgHTML = imagen
            ? `<img src="${imagen}" alt="${p.nombre}" onerror="this.parentElement.innerHTML='<span class=icono-fallback>${icono}</span>'">`
            : `<span class="icono-fallback">${icono}</span>`;
          return `
            <div class="producto-item" onclick="window.verDetalle(${p.id})">
              <div class="producto-item-img">${imgHTML}</div>
              <span class="producto-item-nombre">${p.nombre}</span>
            </div>
          `;
        }).join("")}
      </div>
    `;
    contenido.appendChild(seccion);
  });

  layout.appendChild(sidebar);
  layout.appendChild(contenido);
  productosGrid.appendChild(layout);
};

window.verDetalle = (id) => {
  const producto = todosLosProductos.find(p => p.id === id);
  if (producto) abrirModal(producto);
};

// =====================
// INIT
// =====================
crearModal();

fetch('/api/products')
  .then(r => r.json())
  .then(renderizarMenu)
  .catch(() => {
    productosGrid.innerHTML = '<p class="text-center w-100 py-4">Error al conectar con el servidor</p>';
  });