// src/lib/animaciones.ts
// El ritmo común de las animaciones: lo usan todas las secciones, así la
// invitación entera se mueve igual. El marco nunca se anima.
import type { gsap } from "gsap";

// Cuánto dura una entrada, en segundos: más alto, más lento. Es el mismo
// ritmo de la portada (--ritmo en Portada.astro)
export const DURACION = 2.2;

// Entrada: aparece despacio y frena suave
export const suave = { opacity: 0, duration: DURACION, ease: "sine.out" };

// Reposo: ida y vuelta sin fin. Lo que queda fuera de la pantalla se pausa: si
// no, cada sección que se suma le sigue dando trabajo al celular sin que se vea.
export const vaiven = {
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut",
  onStart(this: gsap.core.Tween) {
    const [elemento] = this.targets<Element>();
    new IntersectionObserver(([vista]) => {
      this.paused(!vista.isIntersecting);
    }).observe(elemento);
  },
};

// Las secciones quedan detrás de la portada: si arrancaran al cargar, la
// animación se gastaría sin que nadie la vea. Esto espera a que abran el
// sobre; si la portada no está en uso, arranca de una.
export function alAbrirInvitacion(arrancar: () => void) {
  const hayPortada = document.getElementById("portada-section");

  if (!hayPortada || (window as any).invitacionAbierta) {
    arrancar();
  } else {
    window.addEventListener("invitacion-abierta", arrancar, { once: true });
  }
}

// Descubre una cursiva (con la clase "trazo") de izquierda a derecha, como si se escribiera
export const escribir = (tl: gsap.core.Timeline, id: string) => {
  const el = document.querySelector<HTMLElement>(id);
  if (!el) return;
  el.classList.add("escribiendo");
  tl.fromTo(
    el,
    { "--tapa": "100%" },
    {
      "--tapa": "0%",
      duration: DURACION,
      ease: "sine.inOut",
      onComplete: () => el.classList.remove("escribiendo"),
    },
    0,
  );
};
