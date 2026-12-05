// Script en línea del <head> (marca que hay JS y activa el respaldo de animaciones).
// Vive aquí para que astro.config.mjs calcule su hash para la CSP y nunca se desincronice.
export const JS_FLAG =
  "document.documentElement.classList.add('js');setTimeout(function(){document.documentElement.classList.add('anim-fallback')},2500)";
