const carrito = [];
const telefonoWhatsApp = "50582006699"; // Código país + número

function formatearPrecio(precio) {
  return typeof precio === "number" ? `C$${precio}` : precio;
}

function agregarAlCarrito(producto, precio) {
  const precioFormateado = formatearPrecio(precio);
  carrito.push({ nombre: producto, precio: precioFormateado });
  actualizarContador();
  mostrarAviso(`Agregado: ${producto}`);
}

function agregarPersonalizado() {
  const baseSelect = document.getElementById("base-select");
  const dijeSelect = document.getElementById("dije-select");
  const acabadoSelect = document.getElementById("acabado-select");
  const nota = document.getElementById("nota-input").value.trim();

  const baseTexto = baseSelect.options[baseSelect.selectedIndex].text;
  const dijeTexto = dijeSelect.options[dijeSelect.selectedIndex].text;
  const acabado = acabadoSelect.value;

  let nombre = `PERSONALIZADO: ${baseTexto} + ${dijeTexto} (${acabado})`;
  if (nota) {
    nombre += ` | Nota: ${nota}`;
  }

  carrito.push({ nombre, precio: "A cotizar" });
  actualizarContador();
  mostrarAviso("Diseño personalizado agregado");
}

function actualizarContador() {
  const contador = document.getElementById("contador-carrito");
  contador.innerText = carrito.length;
}

function finalizarCompra() {
  if (carrito.length === 0) {
    mostrarAviso("Tu carrito está vacío");
    return;
  }

  let mensaje = "Hola, me gustaría pedir lo siguiente:%0A";
  carrito.forEach((item, index) => {
    mensaje += `${index + 1}. ${item.nombre} - ${item.precio}%0A`;
  });
  mensaje += "%0AMuchas gracias.";

  const url = `https://wa.me/${telefonoWhatsApp}?text=${mensaje}`;
  window.open(url, "_blank");
}

function mostrarAviso(texto) {
  const flash = document.getElementById("flash");
  flash.textContent = texto;
  flash.classList.add("show");
  setTimeout(() => flash.classList.remove("show"), 2000);
}

function actualizarPreviews() {
  const baseSelect = document.getElementById("base-select");
  const dijeSelect = document.getElementById("dije-select");
  const baseOption = baseSelect.options[baseSelect.selectedIndex];
  const dijeOption = dijeSelect.options[dijeSelect.selectedIndex];

  const baseImg = document.getElementById("preview-base");
  const dijeImg = document.getElementById("preview-dije");
  const baseLabel = document.getElementById("preview-base-label");
  const dijeLabel = document.getElementById("preview-dije-label");

  if (baseOption.dataset.img) {
    baseImg.src = baseOption.dataset.img;
    baseImg.alt = baseOption.text;
    baseLabel.textContent = baseOption.text;
  }

  if (dijeOption.dataset.img) {
    dijeImg.src = dijeOption.dataset.img;
    dijeImg.alt = dijeOption.text;
    dijeLabel.textContent = dijeOption.text;
  }
}

function iniciarPersonalizador() {
  const baseSelect = document.getElementById("base-select");
  const dijeSelect = document.getElementById("dije-select");

  baseSelect.addEventListener("change", actualizarPreviews);
  dijeSelect.addEventListener("change", actualizarPreviews);

  actualizarPreviews();
}

document.addEventListener("DOMContentLoaded", iniciarPersonalizador);
