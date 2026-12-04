const menu = document.querySelector('[data-js="menu"]');
const capa = document.querySelector('[data-js="capa-menu"]');
const heroContenido = document.querySelector(".hero_contenido");

function abrirMenu() {
  menu.classList.add('menu--abierto');
  capa.classList.add('menu_capa--visible');
}

function cerrarMenu() {
  menu.classList.remove('menu--abierto');
  capa.classList.remove('menu_capa--visible');
}

document.querySelector('[data-js="abrir-menu"]').addEventListener('click', abrirMenu);
document.querySelector('[data-js="cerrar-menu"]').addEventListener('click', cerrarMenu);
capa.addEventListener('click', cerrarMenu);  

const grupos = document.querySelectorAll('[data-js="grupo"]');

grupos.forEach((grupo) => {
  const boton = grupo.querySelector('[data-js="grupo-boton"]');

  boton.addEventListener('click', () => {
    const estabaAbierto = grupo.classList.contains('menu_grupo--abierto');

    grupos.forEach((otro) => {
      otro.classList.remove('menu_grupo--abierto');
      otro.querySelector('[data-js="grupo-boton"]').setAttribute('aria-expanded', 'false');
    });
   
    if (!estabaAbierto) {
      grupo.classList.add('menu_grupo--abierto');
      boton.setAttribute('aria-expanded', 'true');
    }
  });
});

if (heroContenido) {
    for (let i = 0; i < heroContenido.children.length; i++) {
        setTimeout(() => {
            heroContenido.children[i].classList.add('visible');
        }, i * 250);
    }
}