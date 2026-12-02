// Animaciones de la página con GSAP.
// Criterio (Emil Kowalski): una sola entrada coreografiada en la portada, el resto aparece una vez al hacer scroll,
// nada se repite al volver a pasar y con "reducir movimiento" todo se muestra quieto.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'power3.out' });

const $ = (sel: string) => Array.from(document.querySelectorAll<HTMLElement>(sel));

const mm = gsap.matchMedia();

mm.add(
  { motion: '(prefers-reduced-motion: no-preference)', reduce: '(prefers-reduced-motion: reduce)' },
  (ctx) => {
    const { reduce } = ctx.conditions as { motion: boolean; reduce: boolean };

    if (reduce) {
      // Sin movimiento: todo visible desde el inicio y las pantallas quietas.
      gsap.set('[data-anim]', { autoAlpha: 1 });
      return;
    }

    // 1) Portada: los cuadritos del logo llegan volando y se acomodan; el título manda, lo demás lo sigue.
    const px = $('[data-hero="px"]');
    const hero = gsap.timeline({ defaults: { duration: 0.8 } });
    hero
      .fromTo(px, { x: -90, autoAlpha: 0 }, {
        x: 0, autoAlpha: 1, duration: 0.9, stagger: { each: 0.09, from: 'random' },
        onComplete: () => px.forEach((el) => { gsap.set(el, { clearProps: 'transform' }); el.classList.add('floating'); }),
      }, 0)
      .fromTo('[data-hero="title"]', { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, ease: 'power4.out' }, 0.05)
      .fromTo('[data-hero="lead"]', { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7 }, 0.17)
      .fromTo('[data-hero="form"]', { y: 24, scale: 0.98, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.9 }, 0.2)
      .fromTo('[data-hero="fact"]', { y: 10, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 0.6, stagger: { amount: 0.2, ease: 'sine.out' },
      }, 0.28);

    // 2) Tarjetas de servicios: entran una vez, de dos en dos, al llegar a ellas.
    gsap.set('[data-svc-card]', { y: 36, autoAlpha: 0 });
    ScrollTrigger.batch('[data-svc-card]', {
      start: 'top 85%',
      once: true,
      onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.1, overwrite: true }),
    });

    // 3) Problemas comunes: aparecen suave, sin moverse mucho (es texto para leer).
    gsap.set('[data-problem]', { y: 12, autoAlpha: 0 });
    ScrollTrigger.batch('[data-problem]', {
      start: 'top 88%',
      once: true,
      onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, duration: 0.6, stagger: { amount: 0.25, ease: 'sine.out' }, overwrite: true }),
    });

    // 4) Cómo trabajamos: los pasos aparecen en orden y la línea se dibuja conforme bajas.
    gsap.set('[data-step]', { y: 20, autoAlpha: 0 });
    ScrollTrigger.batch('[data-step]', {
      start: 'top 85%',
      once: true,
      onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.12, overwrite: true }),
    });
    const track = document.querySelector('[data-track]');
    if (track) {
      gsap.fromTo(track, { scaleX: 0 }, {
        scaleX: 1, ease: 'none',
        scrollTrigger: { trigger: '.steps-wrap', start: 'top 80%', end: 'bottom 60%', scrub: 0.6 },
      });
    }
  },
);

// Las pantallitas de servicios solo se animan cuando están a la vista (ahorra batería en celular).
$('[data-screen]').forEach((el) => {
  ScrollTrigger.create({ trigger: el, start: 'top 95%', end: 'bottom 5%', toggleClass: 'playing' });
});

// Tipografías y fotos cambian la altura de la página: recalcular al terminar de cargar.
window.addEventListener('load', () => ScrollTrigger.refresh());
