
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

## Estructura de las páginas

```mermaid
flowchart LR
    subgraph INDEX["index.html"]
        direction TB
        i1["Header transparente"] --> i2["Hero con vídeo<br/>Black Friday 50%"]
        i2 --> i3["Destacados<br/>Nuevas novedades"]
        i3 --> i4["Nueva colección<br/>Fiesta"]
        i4 --> i5["Destacados"]
        i5 --> i6["Footer"]
    end

    subgraph MUJER["mujer_tops.html"]
        direction TB
        m1["Header"] --> m2["Banner Black Friday"]
        m2 --> m3["Título y filtros<br/>(fijos al hacer scroll)"]
        m3 --> m4["Rejilla de productos"]
        m4 --> m5["Footer"]
    end

    subgraph HOMBRE["hombre_pantalones.html"]
        direction TB
        h1["Header"] --> h2["Banner Black Friday"]
        h2 --> h3["Título y filtros<br/>(fijos al hacer scroll)"]
        h3 --> h4["Rejilla de productos"]
        h4 --> h5["Footer"]
    end

    subgraph PRODUCTO["producto.html"]
        direction TB
        p1["Header"] --> p2["Galería 2x2<br/>+ información, tallas y Añadir"]
        p2 --> p3["Completa tu look"]
        p3 --> p4["Destacados"]
        p4 --> p5["Footer"]
    end
```
