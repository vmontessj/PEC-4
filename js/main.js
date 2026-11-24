const menu = document.querySelector('[data-js="menu"]');
const capa = document.querySelector('[data-js="capa-menu"]');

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