
let modoActual = 'esperando';

document.getElementById('crearLineaBtn').addEventListener('click', () => {
  modoActual = 'dibujar';
  actualizarBarraEstado();
});

document.getElementById('borrarLineaBtn').addEventListener('click', () => {
  modoActual = 'borrar';
  actualizarBarraEstado();
});

function actualizarBarraEstado() {
  const barra = document.getElementById('barraEstado');
  if (modoActual === 'dibujar') {
    barra.textContent = 'Estado: Dibujando líneas';
  } else if (modoActual === 'borrar') {
    barra.textContent = 'Estado: Borrando líneas';
  } else {
    barra.textContent = 'Estado: Esperando acción';
  }
}
