/* MENÚ LATERAL*/
const menu = document.querySelector('[data-js="menu"]');
const capaMenu = document.querySelector('[data-js="capa-menu"]');

function abrirMenu() {
  menu.classList.add('menu--abierto');
  capaMenu.classList.add('menu_capa--visible');
}

function cerrarMenu() {
  menu.classList.remove('menu--abierto');
  capaMenu.classList.remove('menu_capa--visible');
}

document.querySelector('[data-js="abrir-menu"]').addEventListener('click', abrirMenu);
document.querySelector('[data-js="cerrar-menu"]').addEventListener('click', cerrarMenu);
capaMenu.addEventListener('click', cerrarMenu);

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


const heroContenido = document.querySelector('.hero_contenido');

if (heroContenido) {
  for (let i = 0; i < heroContenido.children.length; i++) {
    setTimeout(() => {
      heroContenido.children[i].classList.add('visible');
    }, i * 250);
  }
}


/* HEADER */
const headerHero = document.querySelector('.header--hero');
const hero = document.querySelector('.hero');

if (headerHero && hero) {
  function comprobarScroll() {
    const limite = hero.offsetHeight - headerHero.offsetHeight;

    if (window.scrollY > limite) {
      headerHero.classList.add('header--scroll');
    } else {
      headerHero.classList.remove('header--scroll');
    }
  }

  window.addEventListener('scroll', comprobarScroll);
  comprobarScroll();
}


/* FAVORITOS */
const favoritos = document.querySelectorAll('.icono--favoritos');

favoritos.forEach((favorito) => {
  favorito.addEventListener('click', () => {
    favorito.classList.toggle('icono--favoritos_03');
  });
});


/* BUSCADOR */
const buscador = document.querySelector('[data-js="buscador"]');
const capaBuscador = document.querySelector('[data-js="capa-buscador"]');
const inputBuscador = document.querySelector('[data-js="buscador-input"]');
const botonBuscar = document.querySelector('[data-js="abrir-buscador"]');

if (buscador && capaBuscador && inputBuscador && botonBuscar) {
  function abrirBuscador() {
    buscador.classList.add('buscador--abierto');
    capaBuscador.classList.add('buscador_capa--visible');
    inputBuscador.focus();
  }

  function cerrarBuscador() {
    buscador.classList.remove('buscador--abierto');
    capaBuscador.classList.remove('buscador_capa--visible');
  }

  botonBuscar.addEventListener('click', abrirBuscador);
  capaBuscador.addEventListener('click', cerrarBuscador);

  const formBuscador = buscador.querySelector('form');

  formBuscador.addEventListener('submit', (evento) => {
    evento.preventDefault();
    cerrarBuscador();
  });
}

/* CESTA: CONTADOR GUARDADO */
const cesta = document.querySelector('[data-js="cesta"]');
const contador = document.querySelector('[data-js="cesta-contador"]');
let productosEnCesta = Number(localStorage.getItem('productosEnCesta')) || 0;

function pintarContador() {
  if (productosEnCesta > 0) {
    contador.textContent = productosEnCesta;
    contador.classList.add('cesta_contador--visible');
    cesta.setAttribute('aria-label', `Carrito, ${productosEnCesta} productos`);
  }
}

pintarContador();

/* SELECCIÓN DE TALLA */
const listaTallas = document.querySelector('[data-js="tallas"]');

if (listaTallas) {
  const tallas = listaTallas.querySelectorAll('.talla');

  tallas.forEach((talla) => {
    talla.addEventListener('click', () => {
      const yaEstabaMarcada = talla.classList.contains('talla--seleccionada');

      tallas.forEach((otra) => {
        otra.classList.remove('talla--seleccionada');
        otra.setAttribute('aria-pressed', 'false');
      });

      if (!yaEstabaMarcada) {
        talla.classList.add('talla--seleccionada');
        talla.setAttribute('aria-pressed', 'true');
      }
    });
  });


  /*  CESTA */
  const botonAñadir = document.querySelector('[data-js="añadir"]');
  const aviso = document.querySelector('[data-js="aviso-talla"]');
  
  botonAñadir.addEventListener('click', () => {
    const elegida = listaTallas.querySelector('.talla--seleccionada');

    if (elegida) {
      aviso.textContent = '';
      productosEnCesta++;
      localStorage.setItem('productosEnCesta', productosEnCesta);
      pintarContador();
    } else {
      aviso.textContent = 'Seleccione una talla.';
    }
  });
}


/*FILTROS DE PRODUCTOS */
const listaFiltros = document.querySelector('[data-js="filtros"]');

if (listaFiltros) {
  const botonesFiltro = listaFiltros.querySelectorAll('.categoria');
  const tarjetas = document.querySelectorAll('.contenedor_productos .card_producto');

  botonesFiltro.forEach((boton) => {
    boton.addEventListener('click', () => {
      const filtro = boton.dataset.filtro;

      botonesFiltro.forEach((otro) => {
        otro.classList.remove('categoria--activo');
        otro.setAttribute('aria-pressed', 'false');
      });

      boton.classList.add('categoria--activo');
      boton.setAttribute('aria-pressed', 'true');

      tarjetas.forEach((tarjeta) => {
        const categorias = tarjeta.dataset.categoria.split(' ');

        if (filtro === 'todo' || categorias.includes(filtro)) {
          tarjeta.classList.remove('oculto');
        } else {
          tarjeta.classList.add('oculto');
        }
      });
    });
  });
}