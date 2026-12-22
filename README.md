# jotahweb

Página personal con enlaces a mis redes sociales. HTML y CSS puros, sin dependencias ni paso de build.

## Ver en local

Abre `index.html` en el navegador.

## Publicar con GitHub Pages

1. En el repo ve a **Settings → Pages**.
2. En **Source** elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`.
3. La web quedará en `https://1mj0t4h.github.io/jotahweb/`.

## Personalizar

- **Foto:** por defecto usa el avatar de GitHub. Para usar otra, sube por ejemplo `avatar.jpg` al repo y cambia el `src` de la imagen en `index.html`.
- **Enlaces:** edita la lista `<ul class="socials">` en `index.html`.
- **Colores:** variables al inicio de `style.css`.

Iconos de marca: [Simple Icons](https://simpleicons.org) (CC0).

## Venta de Jotahcron.pdf

**Desactivada por ahora:** el botón y la ventana de compra están comentados en `index.html`. Para reactivarlos, descomenta los dos bloques.

El botón "Quiero ver Jotahcron.pdf" abre una ventana: la persona elige idioma (English, Español, Português), ve el precio y paga en Hotmart, que le entrega el PDF. El PDF ya no está en este repo (sería descargable gratis). Para activar la venta pega los links de checkout de Hotmart en `CHECKOUT` dentro de `comprar.js`; el precio está en `PRECIO`. Mientras un link esté vacío, ese idioma muestra "Muy pronto".

## Versión de Firebase (jotahcore.web.app)

En `firebase/public` está la página con la foto, los proyectos (jotahcron, jotahcortex, jotahcairos) y las redes, sin la venta del PDF. Para publicarla:

```
cd firebase
npx firebase-tools login
npx firebase-tools deploy --only hosting --project jotahcore
```
