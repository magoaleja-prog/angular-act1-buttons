# 📘 Proyecto Base Angular — Guía para principiantes

## 1. ¿Qué es Angular?

**Angular** es un *framework* de JavaScript/TypeScript creado por Google para construir **aplicaciones web de una sola página** (SPA — *Single Page Application*).

### ¿Qué significa "una sola página"?
En una web tradicional, cada vez que navegas a otra sección se carga un HTML nuevo desde el servidor. En una SPA solo existe un único `index.html` y Angular va cambiando el contenido de la pantalla **sin recargar la página**, dando una sensación mucho más fluida (parecida a una app de móvil).

### ¿Qué tiene de especial Angular?
- **Componentes**: divides la interfaz en piezas reutilizables.
- **TypeScript**: escribes código con tipos (más seguro que JavaScript puro).
- **Reactivo**: la vista se actualiza automáticamente cuando cambian los datos.
- **Inyección de dependencias**: los servicios se inyectan donde se necesitan.
- **Tooling oficial**: una CLI (`ng`) para crear, probar y desplegar.

---

## 2. ¿Cómo se ejecuta este proyecto?

### Requisitos
- Node.js 18 o superior → https://nodejs.org
- npm (se instala junto con Node)

### Pasos

```bash
# 1) Instalar las dependencias (solo la primera vez, tarda un poco)
npm install

# 2) Arrancar el servidor de desarrollo
npm start
# o equivalentemente:
ng serve

# 3) Abrir el navegador en
# http://localhost:4200
```

Cada vez que guardes un archivo, la página se refresca sola (hot reload).

---

## 3. Estructura del proyecto

```
proyecto-base/
├── package.json              ← Lista de librerías y comandos npm
├── angular.json              ← Configuración del CLI de Angular
├── tsconfig.json             ← Configuración del compilador de TypeScript
├── tsconfig.app.json         ← Configuración específica para la app
├── .gitignore                ← Archivos que Git debe ignorar
└── src/
    ├── main.ts               ← Punto de entrada (arranca la app)
    ├── index.html            ← Único HTML real de la app
    ├── styles.css            ← Estilos globales
    └── app/
        ├── app.component.ts  ← Componente raíz (lógica)
        ├── app.component.html← Componente raíz (vista)
        ├── app.component.css ← Componente raíz (estilos)
        ├── saludo/
        │   ├── saludo.component.ts
        │   ├── saludo.component.html
        │   └── saludo.component.css
        └── lista/
            ├── lista.component.ts
            ├── lista.component.html
            └── lista.component.css
```

---

## 4. El concepto más importante: el Componente

Un componente es un bloque de UI con tres partes:

| Parte | Qué hace | Dónde vive |
|---|---|---|
| **Lógica** | Datos y comportamiento (funciones) | archivo `.ts` |
| **Vista** | Lo que se ve en pantalla | template (HTML) |
| **Estilo** | Cómo se ve | styles (CSS) |

---

## 5. Los conceptos clave explicados

- **selector**: nombre de la etiqueta HTML del componente. Ej: `app-saludo`.
- **standalone: true**: componente independiente (forma moderna).
- **imports**: lo que el componente necesita usar en su plantilla.
- **Interpolación `{{ }}`**: muestra variables en el HTML.
- **Property binding `[propiedad]`**: pasa datos del padre al hijo.
- **Event binding `(evento)`**: escucha eventos.
- **Two-way binding `[(ngModel)]`**: une input y variable.
- **`@if` y `@for`**: controlan lo que se muestra.
- **`@Input()`**: recibe datos del padre.
- **`@Output()`**: envía eventos al padre.

---

## 6. Flujo de arranque

1. El navegador carga `src/index.html`
2. Ve la etiqueta `<app-root>` y pide el bundle JS
3. Se ejecuta `src/main.ts`
4. `main.ts` llama a `bootstrapApplication(AppComponent)`
5. Angular reemplaza `<app-root>` con la vista del `AppComponent`
6. `AppComponent` muestra `<app-saludo>` y `<app-lista>`

---

## 7. Ejercicios hechos en este proyecto

- Se separó la lógica de `app.component` y `saludo.component` en los 3 archivos (ts, html, css).
- Se añadió un campo de texto que actualiza el título al escribir (two-way binding con `[(ngModel)]`).
- Se creó `ListaComponent` que recibe un array por `@Input()` y lo muestra con `@for`.
- Se añadió un botón de reset para poner el contador en 0.
- Se cambió el color de fondo de la tarjeta de saludo desde el padre usando una variable (`colorFondo`).

---

## 8. Recursos para seguir aprendiendo

- 📖 Documentación oficial: https://angular.dev
- 🎓 Tutorial interactivo: https://angular.dev/tutorial
- 📺 Canal oficial: https://youtube.com/@Angular
- 🧪 Ejemplos pequeños: https://angular.dev/examples
