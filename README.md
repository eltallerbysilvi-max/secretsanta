# 🎁 Amigo Secreto

Aplicación de una sola página (`index.html`) para organizar un sorteo de Amigo Secreto. Funciona 100 % en el navegador: sin base de datos ni servidor.

## Cómo usarla

1. Publica `index.html` en internet (por ejemplo con **GitHub Pages**: *Settings → Pages → Deploy from a branch*).
2. Abre la dirección publicada, revisa los participantes, agrega exclusiones y los detalles del evento.
3. Presiona **Realizar sorteo** y envía a cada persona su enlace con **Copiar enlace** o **WhatsApp**.

Cada enlace lleva el resultado codificado (UTF-8 + ofuscación + Base64) en el parámetro `?s=`. El organizador nunca ve quién le tocó a quién.

> Importante: haz el sorteo desde la dirección publicada, no desde el archivo abierto en tu computador (`file://`), para que los enlaces funcionen en otros celulares.

## Estilos (Tailwind)

Los estilos de Tailwind van compilados **dentro** de `index.html`, así la página no depende de un CDN externo (algunos celulares y navegadores lo bloquean). Si cambias clases en `index.html`, regenera el CSS:

```bash
npm install
npm run build:css
```
