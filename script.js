function cambiarTitulo() {
  document.getElementById("titulo").innerText = "Otro titulo";
}

function cambiarColores() {
  document.getElementById("subtitulo").style.color = "pink";
  document.getElementById("descripcion").style.color = "pink";
}

function ordenarContenido() {
  let cont = document.getElementById("contenido");
  if (cont.classList.contains("filas")) {
    cont.classList.remove("filas");
    cont.classList.add("columnas");
  } else {
    cont.classList.remove("columnas");
    cont.classList.add("filas");
  }
}

function agregarImagen() {
  let contenedor = document.getElementById("imagen");
  if (!contenedor.innerHTML) {
    contenedor.innerHTML = '<img src="imagen/imagen.jpg" alt="imagen">';
  }
}
