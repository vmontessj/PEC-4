# PEC 5.
## Hero.
Para el hero y según lo que hemos visto en clase, quise incluir una pequeña animación para los diferentes títulos y secciones que aparecen sobre el video.
Ahora los textos y botones que aparecen sobre el vídeo entran en cascada.
Para esta he utilizado:
```css
.hero_contenido > * {
    opacity: 0;     
    transform: translateY(-20px);              
    transition: opacity 0.8s ease, transform 0.8s ease;
}

.hero_contenido > .visible {
    opacity: 1;
    transform: translateY(0);                      
}
```
De este modo, se aplica la opacidad a los hijos de la sección y se aplica tanto la transformación y la transición. Si lo añadía directamente en la sección que tenía como ".hero_contenido" se aplicaba al contenedor en sí y no se veía nada.

## Header / Nav.
Para el header, quedaba terminar de hacerlo completamente funcional haciendo que, según el scroll que hiciera el usuario, volviera a su estado "hover" en el que es completamente visible. Para esto, he tomado como referencia el espacio / altura que ocupa el Hero, que es sobre la única sección en la que el Header estará transparente. 

### Buscador.
El botón de "buscar" ahora tiene su interacción y abre la pestaña para buscar productos dentro de la página. 

## Favoritos
Al pulsar el corazón de una tarjeta, se rellena de rojo para marcar el producto como favorito. Al volver a pulsarlo, se desmarca.

## Sección Producto.
En la sección de "producto" faltaba añadir funcionalidad a las tallas, ahora se pueden seleccionar únicamente las disponibles, y al presionar el botón "añadir" se añade el producto a la cesta con un contador. He añadido que, al intentar añadir el producto sin seleccionar una talla, salte un pequeño texto en rojo que avise al usuario. 
El número de productos de la cesta se guarda con localStorage, así que el contador se mantiene al cambiar de página y al recargar.

## Secciones Mujer / Hombre
He añadido la interacción que faltaba en los filtros de categorías. Cada tarjeta tiene un atributo `data-categoria` y cada botón un `data-filtro`. Al pulsar un filtro, el JavaScript marca ese botón y oculta las tarjetas que no pertenecen a esa categoría. Una prenda puede tener varias categorías (por ejemplo, un vaquero recto aparece en "Vaqueros" y en "Rectos").

# PEC 4. 
Para esta entrega he diseñado y construido para una supuesta marca de ropa 4 páginas diferentes : index, secciones "mujer" y "hombre" y una página de producto. En relación al diseño final de la página web, hice algunos cambios estéticos y otras modificaciones pensando en una mejor estructura. 

Respecto al diseño en Figma, la paleta de colores inicial me limitaba mucho a la hora de elegir imágenes o diseñar la web. Por lo que, tomando también como referencia webs de otras marcas, finalmente la paleta terminó siendo monocromática.

Durante el desarrollo consulté a Claude Code para resolver dudas de código y accesibilidad. Estas modificaciones están también abiertas a posibles mejoras.

### Estructura del proyecto
```
PEC 4/
├── index.html
├── mujer_tops.html
├── hombre_pantalones.html
├── producto.html
├── css/
│   ├── main.css        → estilos comunes (header, menú, botones, tarjetas, footer)
│   └── secciones.css   → estilos de páginas concretas (filtros, ficha de producto, banner)
├── js/
│   └── main.js         → menú lateral y acordeón
├── img/
│   ├── MUJER/
│   ├── HOMBRE/
│   └── COLECCION/
└── video/
```

## Header / Nav
En cuanto a la navegación de la web, decidí cambiar el diseño original por un menú desplegable, ya que le permite a la marca la posibilidad de colocar más secciones sin verse el navegador saturado de contenido. Para la entrega y navegación entre páginas añadí JavaScript para abrir y cerrar el menú lateral y desplegar sus subcategorías.

Por ahora el header está transparente, permitiendo visualizar el video de la campaña/promoción, con una animación por "hover" para una mejor navegación por el mismo. En esta sección faltaría, para la PEC 5, añadir con Javascript que, al hacer scroll y entre en contacto con el resto de secciones, también deje de estar transparente.

## Main / Secciones
Para el resto de secciones he intentado optimizar lo mejor posible todas las clases y pequeñas animaciones con css. 
He añadido recomendaciones de Claude Code sobre accesibilidad como las etiquetas "article", poner botones en vez de enlaces y el uso de las etiquetas semánticas:
`<del class="precio_antiguo"></del>`
`<ins class="precio_nuevo"></ins>` 
Para que los lectores de pantalla entiendan que es un precio anterior a la  oferta, en vez de tachar el precio solo con CSS.
También he usado para que el diseño fuera responsive tanto clamp en textos como media query.

## PEC 5
Para el desarrollo de la PEC 5 he dejado por hacer:
- Header: dejar de ser transparente al hacer scroll.
- Filtros útiles de categorías en las secciones de ropa.
- Selección de talla en la página de producto.
- Botón "Añadir" a la cesta.
- Botón de favoritos en las tarjetas.

## Diagrama Mermaid
```mermaid
flowchart TD
    HEADER["Header común<br/>Menú · Buscador · BRUME · Cuenta · Favoritos · Cesta"]

    HEADER --> INDEX["index.html<br/>Inicio"]
    HEADER --> MUJER["mujer_tops.html<br/>Tops mujer"]
    HEADER --> HOMBRE["hombre_pantalones.html<br/>Pantalones hombre"]

    INDEX --> PRODUCTO["producto.html<br/>Ficha de producto"]
    MUJER --> PRODUCTO
    HOMBRE --> PRODUCTO

    INDEX -.-> FOOTER["Footer común<br/>Boletín · Contacto · Asistencia · Empresa · Legal"]
    MUJER -.-> FOOTER
    HOMBRE -.-> FOOTER
    PRODUCTO -.-> FOOTER
```

