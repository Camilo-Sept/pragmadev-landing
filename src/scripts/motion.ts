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
    //    El párrafo que explica qué hacemos se pinta de inmediato (es lo más grande de la portada en celular
    //    y Google mide cuándo aparece: LCP).
    const px = $('[data-hero="px"]');
    const hero = gsap.timeline({ defaults: { duration: 1.2 } });
    hero
      .fromTo(px, { x: -110, autoAlpha: 0 }, {
        x: 0, autoAlpha: 1, duration: 1.6, stagger: { each: 0.16, from: 'random' },
        onComplete: () => px.forEach((el) => { gsap.set(el, { clearProps: 'transform' }); el.classList.add('floating'); }),
      }, 0)
      .fromTo('[data-hero="title"]', { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, ease: 'power4.out' }, 0.1)
      .fromTo('[data-hero="form"]', { y: 24, scale: 0.98, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 1.3 }, 0.45)
      .fromTo('[data-hero="fact"]', { y: 10, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 0.9, stagger: { amount: 0.45, ease: 'sine.out' },
      }, 0.6);

    // 2) Tarjetas de servicios: entran una vez, de dos en dos, al llegar a ellas.
    gsap.set('[data-svc-card]', { y: 36, autoAlpha: 0 });
    ScrollTrigger.batch('[data-svc-card]', {
      start: 'top 85%',
      once: true,
      onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, duration: 1.2, stagger: 0.2, overwrite: true }),
    });

    // 2b) Ejemplos: las tarjetas entran juntas y las barras del dashboard crecen una vez.
    gsap.set('[data-ex]', { y: 36, autoAlpha: 0 });
    ScrollTrigger.batch('[data-ex]', {
      start: 'top 85%',
      once: true,
      onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, duration: 1.2, stagger: 0.2, overwrite: true }),
    });
    const bars = $('[data-bar]');
    if (bars.length) {
      gsap.fromTo(bars, { scaleY: 0 }, {
        scaleY: 1, duration: 1.4, ease: 'power3.out', stagger: { each: 0.06 },
        scrollTrigger: { trigger: bars[0].closest('[data-ex]'), start: 'top 75%', once: true },
      });
    }

    // 3) Problemas comunes: aparecen suave, sin moverse mucho (es texto para leer).
    gsap.set('[data-problem]', { y: 12, autoAlpha: 0 });
    ScrollTrigger.batch('[data-problem]', {
      start: 'top 88%',
      once: true,
      onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, duration: 0.9, stagger: { amount: 0.5, ease: 'sine.out' }, overwrite: true }),
    });

    // 3b) Experiencia y razones: mismo tratamiento sobrio que los problemas.
    for (const sel of ['[data-exp]', '[data-reason]']) {
      gsap.set(sel, { y: 16, autoAlpha: 0 });
      ScrollTrigger.batch(sel, {
        start: 'top 88%',
        once: true,
        onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, duration: 1, stagger: { amount: 0.5, ease: 'sine.out' }, overwrite: true }),
      });
    }

    // 4) Cómo trabajamos: los pasos aparecen en orden y la línea se dibuja conforme bajas.
    gsap.set('[data-step]', { y: 20, autoAlpha: 0 });
    ScrollTrigger.batch('[data-step]', {
      start: 'top 85%',
      once: true,
      onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.22, overwrite: true }),
    });
    // 5) Logo en "Nosotros": los cuadritos llegan como datos que entran a la P, en ola (el más cercano primero).
    //    Después, cada pocos segundos, un pulso suave recorre los cuadritos hacia la P.
    const logo = document.querySelector('[data-logo]');
    const sqs = $('[data-logo-sq]').sort((a, b) => Number(a.dataset.order) - Number(b.dataset.order));
    if (logo && sqs.length) {
      gsap.set(sqs, { x: (i) => -160 - i * 45, y: (i) => (i % 2 ? 18 : -14), autoAlpha: 0, rotation: -8 });
      const pulse = gsap.timeline({ repeat: -1, repeatDelay: 4.5, paused: true });
      pulse.to([...sqs].reverse(), {
        keyframes: [{ scale: 1.14, filter: 'brightness(1.35)', duration: 0.45, ease: 'sine.out' }, { scale: 1, filter: 'brightness(1)', duration: 0.6, ease: 'sine.inOut' }],
        stagger: 0.18,
      });
      gsap.timeline({ scrollTrigger: { trigger: logo, start: 'top 80%', once: true }, onComplete: () => { pulse.play(); } })
        .to(sqs, { x: 0, y: 0, rotation: 0, autoAlpha: 1, duration: 1.8, ease: 'power3.out', stagger: { each: 0.2 } });
      ScrollTrigger.create({ trigger: logo, start: 'top bottom', end: 'bottom top', onToggle: (st) => (st.isActive ? pulse.resume() : pulse.pause()) });
    }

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
