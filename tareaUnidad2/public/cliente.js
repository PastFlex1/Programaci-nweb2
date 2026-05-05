const socket = io();
const API_BASE = "/api/productos";

// --- Sistema de Modales Personalizados ---
function showModal({ title, message, type = "success", onConfirm = null }) {
  const overlay = document.createElement("div");
  overlay.className = "custom-modal-overlay";
  
  const modal = document.createElement("div");
  modal.className = "custom-modal";
  
  // Iconos según tipo
  const icons = { success: "✅", danger: "⚠️", error: "❌" };
  
  modal.innerHTML = `
    <div style="font-size: 3rem; margin-bottom: 0.5rem;">${icons[type] || "🔔"}</div>
    <h3>${title}</h3>
    <p>${message}</p>
    <div class="modal-actions">
      ${onConfirm ? `<button class="modal-btn modal-btn-cancel" id="modal-cancel">Cancelar</button>` : ""}
      <button class="modal-btn modal-btn-${type}" id="modal-confirm">${onConfirm ? "Confirmar" : "Aceptar"}</button>
    </div>
  `;
  
  overlay.appendChild(modal);
  document.body.appendChild(overlay);
  
  const close = () => document.body.removeChild(overlay);
  
  document.getElementById("modal-confirm").onclick = () => {
    close();
    if (onConfirm) onConfirm();
  };
  
  const cancelBtn = document.getElementById("modal-cancel");
  if (cancelBtn) cancelBtn.onclick = close;
}
// ----------------------------------------

async function cargarProductos() {
  const res = await fetch(API_BASE);
  const productos = await res.json();
  renderizar(productos);
}

function renderizar(productos) {
  const lista = document.getElementById("lista");
  if (!lista) return;
  lista.innerHTML = "";
  productos.forEach(p => {
    const card = document.createElement("div");
    card.className = "producto-card";
    card.innerHTML = `
      <div class="img-container">
        ${p.imagen ? `<img src="${p.imagen}" alt="${p.nombre}">` : `<div style="height:100%; background:#f1f5f9; display:flex; align-items:center; justify-content:center; color:#94a3b8">Sin imagen</div>`}
      </div>
      <div class="producto-info">
        <h3>${escapeHtml(p.nombre)}</h3>
        <p class="precio">$${p.precio}</p>
        <p class="descripcion">${escapeHtml(p.descripcion || "Sin descripción adicional")}</p>
        <button class="btn-delete" onclick="eliminar('${p._id}')">🗑️ Eliminar Producto</button>
      </div>
    `;
    lista.appendChild(card);
  });
}

window.eliminar = async (id) => {
  showModal({
    title: "Eliminar Producto",
    message: "¿Estás seguro de que quieres eliminar este producto? Esta acción no se puede deshacer.",
    type: "danger",
    onConfirm: async () => {
      await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
      cargarProductos();
    }
  });
};

const form = document.getElementById("formProducto");
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append("nombre", document.getElementById("nombre").value);
    fd.append("precio", document.getElementById("precio").value);
    fd.append("descripcion", document.getElementById("descripcion").value);
    const file = document.getElementById("imagen").files[0];
    if (file) fd.append("imagen", file);
    
    try {
      const res = await fetch(API_BASE, { method: "POST", body: fd });
      const data = await res.json();
      
      if (!res.ok) {
        showModal({ title: "Error", message: data.error || "No se pudo crear el producto", type: "error" });
        return;
      }
      
      form.reset();
      cargarProductos();
      showModal({ title: "¡Éxito!", message: "Producto añadido correctamente al inventario", type: "success" });
    } catch (err) {
      showModal({ title: "Error de Conexión", message: "No se pudo comunicar con el servidor", type: "error" });
    }
  });
}

function escapeHtml(str) {
  return str.replace(/[&<>]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[m] || m));
}

// Inicializar solo si existe el elemento lista
if (document.getElementById("lista")) {
  cargarProductos();
}

// Lógica del Chat
const chatMensajes = document.getElementById("chat-mensajes");
const mensajeInput = document.getElementById("mensajeInput");
const enviarBtn = document.getElementById("enviarBtn");

if (chatMensajes && mensajeInput && enviarBtn) {
  // Función para agregar mensaje a la vista
  const agregarMensaje = (data) => {
    const div = document.createElement("div");
    div.className = "message";
    div.innerHTML = `
      <span class="message-user">${escapeHtml(data.usuario)}</span>
      <div class="message-bubble">${escapeHtml(data.mensaje)}</div>
    `;
    chatMensajes.appendChild(div);
    chatMensajes.scrollTop = chatMensajes.scrollHeight;
  };

  // Enviar mensaje
  const enviar = () => {
    const msg = mensajeInput.value.trim();
    if (msg) {
      socket.emit("chat message", { mensaje: msg });
      mensajeInput.value = "";
    }
  };

  enviarBtn.addEventListener("click", enviar);
  mensajeInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") enviar();
  });

  // Escuchar historial inicial
  socket.on("historial", (mensajes) => {
    chatMensajes.innerHTML = "";
    mensajes.forEach(agregarMensaje);
  });

  // Escuchar mensajes nuevos
  socket.on("chat message", agregarMensaje);
}

// Sockets para actualización de productos en tiempo real
socket.on("producto_creado", cargarProductos);
socket.on("producto_actualizado", cargarProductos);
socket.on("producto_eliminado", cargarProductos);