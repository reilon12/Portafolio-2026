const botonMenu = document.getElementById("boton-menu");
const menu = document.getElementById("menu");
const links = document.querySelectorAll("nav a");


botonMenu.addEventListener("click", function () {
  menu.classList.toggle("abierto");
});


links.forEach(function (link) {
  link.addEventListener("click", function () {
    menu.classList.remove("abierto");
  });
});

const secciones = document.querySelectorAll("section");
const redes = document.getElementById("redes");

function revisarSecciones() {
  let actual = secciones[0];

  secciones.forEach(function (seccion) {
  
    const arriba = seccion.getBoundingClientRect().top;

    
    if (arriba < window.innerHeight * 0.8) {
      seccion.classList.add("visible");
    }

   
    if (arriba < window.innerHeight / 2) {
      actual = seccion;
    }
  });

  
  document.documentElement.style.setProperty("--acento", actual.dataset.color);

  
  links.forEach(function (link) {
    if (link.getAttribute("href") === "#" + actual.id) {
      link.classList.add("activo");
    } else {
      link.classList.remove("activo");
    }
  });

 
  if (actual.id === "contacto") {
    redes.classList.add("oculto");
  } else {
    redes.classList.remove("oculto");
  }
}


window.addEventListener("scroll", revisarSecciones);
revisarSecciones();













